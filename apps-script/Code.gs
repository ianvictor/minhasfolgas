/**
 * Minhas Folgas — cria uma agenda no Google Agenda com as folgas
 * de uma escala alternada (semana A / semana B).
 * Publicar como App da Web: Executar como "Usuário que acessa o app".
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Minhas Folgas')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function parseDate_(s) {
  var p = s.split('-').map(Number);
  return new Date(p[0], p[1] - 1, p[2], 12, 0, 0);
}

function addDays_(d, n) {
  var x = new Date(d.getTime());
  x.setDate(x.getDate() + n);
  return x;
}

function weekStart_(d, ws) {
  return addDays_(d, -((d.getDay() - ws + 7) % 7));
}

/** Semana A (0) ou B (1) para uma data. */
function weekType_(d, ref0, ws) {
  var w = Math.round((weekStart_(d, ws) - ref0) / 864e5 / 7);
  return ((w % 2) + 2) % 2;
}

/**
 * cfg = {a:[dias], b:[dias], ref:'yyyy-mm-dd', ws:0|1, ini, fim,
 *        nome:'Folgas', titulo:'Folga', lembrete:true, hora:18, substituir:true}
 * dias: 0=domingo ... 6=sábado
 */
function criarAgenda(cfg) {
  var ini = parseDate_(cfg.ini);
  var fim = parseDate_(cfg.fim);
  if (fim < ini) throw new Error('A data final é antes da inicial.');
  if (!cfg.a.length && !cfg.b.length) throw new Error('Marque pelo menos um dia de folga.');

  var nome = (cfg.nome || 'Folgas').trim();
  var titulo = (cfg.titulo || 'Folga').trim();
  var ws = Number(cfg.ws);
  var ref0 = weekStart_(parseDate_(cfg.ref), ws);

  // Se já existe uma agenda com esse nome, apaga para não duplicar.
  if (cfg.substituir) {
    CalendarApp.getOwnedCalendarsByName(nome).forEach(function (c) { c.deleteCalendar(); });
  }

  var cal = CalendarApp.createCalendar(nome, {
    color: CalendarApp.Color.ORANGE,
    timeZone: Session.getScriptTimeZone(),
    summary: 'Folgas geradas pela escala (semanas A/B).'
  });

  var ate = new Date(fim.getFullYear(), fim.getMonth(), fim.getDate(), 23, 59, 0);
  var total = 0;

  // Uma série recorrente (a cada 2 semanas) para cada dia de folga.
  [[cfg.a, 0, 'A'], [cfg.b, 1, 'B']].forEach(function (grupo) {
    grupo[0].forEach(function (dia) {
      // primeira data >= início que cai nesse dia da semana e no tipo de semana certo
      var d = new Date(ini.getTime());
      for (var i = 0; i < 14; i++) {
        if (d.getDay() === Number(dia) && weekType_(d, ref0, ws) === grupo[1]) break;
        d = addDays_(d, 1);
      }
      if (d > fim) return;

      var rec = CalendarApp.newRecurrence().addWeeklyRule().interval(2).until(ate);
      var serie = cal.createAllDayEventSeries(titulo, d, rec, {
        description: 'Folga da semana ' + grupo[2]
      });
      serie.removeAllReminders();
      if (cfg.lembrete) {
        // evento de dia inteiro começa 00:00; lembrete na véspera no horário escolhido
        serie.addPopupReminder((24 - Number(cfg.hora)) * 60);
      }
      try { serie.setTransparency(CalendarApp.EventTransparency.TRANSPARENT); } catch (e) {}

      total += Math.floor((fim - d) / 864e5 / 14) + 1;
    });
  });

  return { nome: nome, total: total, id: cal.getId() };
}
