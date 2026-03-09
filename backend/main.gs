function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var dados = JSON.parse(e.postData.contents);
    
    var nomeEvento = dados.evento || "teste";
    var sheet = ss.getSheetByName(nomeEvento);

    // 1. Se a aba não existir, cria e configura as colunas
    if (!sheet) {
      sheet = ss.insertSheet(nomeEvento);
      sheet.appendRow(["RA", "Evento", "Tipo", "Data/Hora", "Responsável", "Permanência (min)"]);
      sheet.getRange("A1:F1").setFontWeight("bold").setBackground("#f3f3f3");
    }

    var ra = dados.ra || dados.cod;
    var tipo = dados.tipo.toLowerCase(); // 'entrada' ou 'saida'
    var agora = new Date();
    var permanencia = "";

    // 2. Lógica de cálculo de saída (opcional, mas agrega muito valor)
    if (tipo === "saída" || tipo === "saida") {
      permanencia = calcularPermanencia(sheet, ra, agora);
    }

    // 3. Registra os dados
    sheet.appendRow([
      ra,
      nomeEvento,
      tipo.toUpperCase(),
      agora,
      dados.responsavel,
      permanencia
    ]);

    return ContentService.createTextOutput("Sucesso: Registro computado")
      .setMimeType(ContentService.MimeType.TEXT);

  } catch (erro) {
    return ContentService.createTextOutput("Erro: " + erro.toString())
      .setMimeType(ContentService.MimeType.TEXT);
  }
}

// Função auxiliar para achar a última entrada e calcular o tempo
function calcularPermanencia(sheet, ra, horaSaida) {
  var dados = sheet.getDataRange().getValues();
  // Percorre de baixo para cima para achar a entrada mais recente deste RA
  for (var i = dados.length - 1; i >= 0; i--) {
    if (dados[i][0] == ra && dados[i][2].toLowerCase() === "entrada") {
      var horaEntrada = new Date(dados[i][3]);
      var diffMs = horaSaida - horaEntrada;
      var diffMin = Math.round(diffMs / 60000);
      return diffMin + " min";
    }
  }
  return "Entrada não encontrada";
}