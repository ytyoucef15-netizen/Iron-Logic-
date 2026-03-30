// script.js
let target = 2500;
let consumed = 0;

// 1. تحليل الجسم
function calculateMetrics() {
    const w = document.getElementById('weight').value;
    const h = document.getElementById('height').value;
    const a = document.getElementById('age').value;
    const g = document.getElementById('gender').value;

    if(w && h && a) {
        let bmr = (10 * w) + (6.25 * h) - (5 * a) + (g == 1 ? 5 : -161);
        let maint = Math.round(bmr * 1.5);
        
        target = maint;
        document.getElementById('maint-val').innerText = maint;
        document.getElementById('cut-val').innerText = maint - 500;
        document.getElementById('bulk-val').innerText = maint + 500;
        document.getElementById('target-display').innerText = maint;
        document.getElementById('results').style.display = 'grid';
    }
}

// 2. إضافة وجبة
function addMeal() {
    const name = document.getElementById('meal-name').value;
    const cal = parseInt(document.getElementById('meal-cal').value);
    
    if(name && cal) {
        consumed += cal;
        updateUI(name, cal);
    }
}

function updateUI(name, cal) {
    document.getElementById('consumed-val').innerText = consumed;
    const perc = (consumed / target) * 100;
    document.getElementById('bar').style.width = Math.min(perc, 100) + "%";
    
    const li = document.createElement('li');
    li.innerHTML = `<span>${name}</span> <b>${cal} Kcal</b>`;
    document.getElementById('meal-list').prepend(li);
}

// 3. عبارات تحفيزية (نصائح علمية)
const tips = [
    "Prioritize sleep: 7-9 hours for recovery.",
    "Protein intake: 1.6g to 2.2g per kg of bodyweight.",
    "Hydration is key: 3-4 liters daily.",
    "Track your progress: Numbers don't lie."
];

setInterval(() => {
    document.getElementById('sci-tip').innerText = tips[Math.floor(Math.random()*tips.length)];
}, 5000);