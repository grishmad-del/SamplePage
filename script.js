const $ = id => document.getElementById(id);

function toggleUnitLabel() {
    $('tempLabel').firstChild.textContent = `Temp (°${$('unit').value}): `;
}

function predictHeatRisk() {
    let t = parseFloat($('temperature').value), r = parseFloat($('humidity').value), u = $('unit').value;
    if (isNaN(t) || isNaN(r) || r < 0 || r > 100) return alert("Invalid inputs");

    let T = (u === 'C') ? (t * 1.8) + 32 : t, HI = T;

    if (T >= 80) {
        HI = 0.5 * (T + 61 + ((T - 68) * 1.2) + (r * 0.094));
        if (HI >= 80) {
            HI = -42.379 + 2.04901523*T + 10.14333127*r - 0.22475541*T*r - 0.00683783*T*T - 0.05481717*r*r + 0.00122874*T*T*r + 0.00085282*T*r*r - 0.00000199*T*T*r*r;
            if (r < 13 && T <= 112) HI -= ((13 - r) / 4) * Math.sqrt((17 - Math.abs(T - 95)) / 17);
            else if (r > 85 && T <= 87) HI += ((r - 85) / 10) * ((87 - T) / 5);
        }
    }

    let disp = (u === 'C') ? ((HI - 32) * 5/9).toFixed(1) + " °C" : HI.toFixed(1) + " °F";
    
    // Condensed rules mapping array: [Threshold, Category, Color, Advice]
    const rules = [
        [80, "Normal", "#2ecc71", "Safe. No precautions needed."],
        [91, "Caution", "#f1c40f", "Fatigue possible. Drink water."],
        [103, "Extreme Caution", "#e67e22", "Heat exhaustion risk. Limit heavy activity."],
        [125, "Danger", "#e74c3c", "Heat stroke likely. Stay in shade/AC."],
        [Infinity, "Extreme Danger", "#c0392b", "Imminent health crisis. Avoid outdoors."]
    ];
    const [_, cat, col, adv] = rules.find(([v]) => HI < v);

    $('resultBox').style.display = "block";
    $('resultBox').style.background = col + "15";
    $('resultBox').style.border = `1px solid ${col}`;
    $('heatIndexDisplay').innerText = disp;
    $('heatIndexDisplay').style.color = col;
    $('riskBadge').innerText = cat;
    $('riskBadge').style.background = col;
    $('advice').innerText = adv;
}
