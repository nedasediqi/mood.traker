document.addEventListener('DOMContentLoaded', function() {
    // وقتی صفحه کامل لود شد ای فنکشن اجرا میشه

    const moodInputs = document.querySelectorAll('input[name="mood"]');
    const noteInput = document.getElementById('noteInput');
    const saveNoteBtn = document.getElementById('saveNote');
    const resetBtn = document.getElementById('resetData');  const dailyQuote = document.getElementById('dailyQuote');
    const moodChart = document.getElementById('moodChart');



    // آرایه‌ای از جملات انگیزشی

    const quotes = [
        "Every day is a new opportunity.",
        "Believe in yourself.",
        "Small steps are better than none.",
        "Life is short, smile more.",
        "Success comes from consistent effort."
    ];


    dailyQuote.textContent = quotes[Math.floor(Math.random()*quotes.length)];
    // یک جمله‌ی رندوم را در صفحه نمایش میده بری انگیزه روزانه

    let moodData = JSON.parse(localStorage.getItem('moodData')) || {};
    function saveData(){
        localStorage.setItem('moodData', JSON.stringify(moodData));        drawChart();
    }

    moodInputs.forEach(input=>{
        input.addEventListener('change', ()=>{
            const today = new Date().toISOString().split('T')[0];
            // تاریخ امروز به صورت YYYY-MM-DD

            moodData[today] = { mood: input.value, note: noteInput.value };

   saveData();
            // داده‌ها ذخیره و نمودار به‌روزرسانی می‌شود
            // اطلاع به کاربر که امروز ذخیره شد

            alert("Today's mood saved!");

            noteInput.value='';        });
    });

    saveNoteBtn.addEventListener('click', ()=>{
        const today = new Date().toISOString().split('T')[0];
        const selected = Array.from(moodInputs).find(i=>i.checked);
 if(selected){
            moodData[today].note = noteInput.value;
                    // بررسی می‌کند که آیا حالت روحی انتخاب شده است

            // اگر حالت روحی انتخاب شده یادداشت را ذخیره  میکنهع

            saveData();
            alert("Note saved!");
        } else { 
            alert("Please select a mood first!");
            // اگر حالت روحی انتخاب نشده باشه هشدار میده
        }
    });
            // تایید پاک کدن  داده‌ها

    resetBtn.addEventListener('click', ()=>{
        if(confirm("Are you sure you want to reset all data?")){

            moodData={};
            // پاک کردن داده‌ها
  saveData();
        }
    });

    function drawChart(){
        const ctx = moodChart.getContext('2d');
        ctx.clearRect(0,0,moodChart.width,moodChart.height);
        // پاک میکنه canvas قبل از رسم دوباره

        const days = Object.keys(moodData).slice(-7);
        days.forEach((day,i)=>{
            const x = 40 + i*45; const y = 120;
            ctx.fillStyle = '#1b73e8';
            ctx.fillRect(x-15, y-10, 30, 20);
            // رسم مستطیل برای نمایش حالت روحی

            ctx.fillStyle = '#fff';
            ctx.font='10px Poppins';
            ctx.fillText(moodData[day].mood, x-15, y+5);

            if(moodData[day].note){
                ctx.fillStyle='#333';
                ctx.font='9px Poppins';
                ctx.fillText(moodData[day].note, x-15, y+20);
                // اگر یادداشت وجود داشته باشه د پایین مستطیبل  مینویسه 
            }
        });

        ctx.strokeStyle='#aaa';
        ctx.beginPath(); ctx.moveTo(30,150); ctx.lineTo(350,150); ctx.stroke();
    }
          drawChart();


});
