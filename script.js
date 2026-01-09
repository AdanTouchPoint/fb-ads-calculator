const inputs = document.querySelectorAll('input');

function update() {
    // Captura de valores
    const spend = parseFloat(document.getElementById('adSpend').value) || 0;
    const cpc = parseFloat(document.getElementById('cpc').value) || 0;
    const conv = (parseFloat(document.getElementById('convRate').value) || 0) / 100;
    const qual = (parseFloat(document.getElementById('qualRate').value) || 0) / 100;
    const seq = (parseFloat(document.getElementById('seqRate').value) || 0) / 100;
    const upsell = (parseFloat(document.getElementById('upsellRate').value) || 0) / 100;
    const rev = parseFloat(document.getElementById('avgRev').value) || 0;
    const costProd = parseFloat(document.getElementById('cogs').value) || 0;
    const agency = parseFloat(document.getElementById('agency').value) || 0;

    // Lógica
    const sessions = cpc > 0 ? spend / cpc : 0;
    const leads = sessions * conv;
    const cpl = leads > 0 ? spend / leads : 0;

    const qualLeads = leads * qual;
    const sequences = qualLeads * seq;
    const sales = sequences * (1 + upsell); // Estimación basada en flujo

    const grossRev = sales * rev;
    const cpa = sales > 0 ? spend / sales : 0;
    const profitPerSale = rev - costProd;
    
    const totalInvested = spend + agency + (sales * costProd);
    const netMonth = grossRev - totalInvested;
    const roas = spend > 0 ? grossRev / spend : 0;
    const roi = totalInvested > 0 ? (netMonth / totalInvested) * 100 : 0;

    // Renderizado
    document.getElementById('outSessions').innerText = Math.round(sessions).toLocaleString();
    document.getElementById('outLeads').innerText = Math.round(leads).toLocaleString();
    document.getElementById('outCPL').innerText = "$ " + cpl.toFixed(2);
    document.getElementById('outQualLeads').innerText = Math.round(qualLeads);
    document.getElementById('outSeq').innerText = Math.round(sequences);
    document.getElementById('outSales').innerText = Math.round(sales);
    document.getElementById('outGrossRev').innerText = "$ " + grossRev.toLocaleString();
    document.getElementById('outCPA').innerText = "$ " + cpa.toFixed(2);
    document.getElementById('outProfitPerSale').innerText = "$ " + profitPerSale.toFixed(2);
    document.getElementById('outNetMonth').innerText = "$ " + netMonth.toLocaleString();
    document.getElementById('outROAS').innerText = roas.toFixed(2);
    document.getElementById('outROI').innerText = roi.toFixed(2) + " %";
}

inputs.forEach(i => i.addEventListener('input', update));
update(); // Carga inicial