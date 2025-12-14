function addZero(num) {
    if (num < 10) {
        return "0" + num;
    } else {
        return num;
    }
}

function updateClock() {
    const date = new Date();

    let hours = addZero(date.getHours());
    let minutes = addZero(date.getMinutes());
    let seconds = addZero(date.getSeconds());

    let day = addZero(date.getDate());
    let month = addZero(date.getMonth() + 1);
    let year = date.getFullYear();

    let dayName = date.toLocaleDateString("en-US", { weekday: "long" });

    // تحديث الساعة
    document.getElementById("clock").textContent = `${hours}:${minutes}:${seconds}`;

    // تحديث التاريخ
    document.getElementById("date").textContent = `${day} : ${month} : ${year}`;

    // تحديث اليوم
    document.getElementById("day").textContent = dayName;
}

// تشغيل الساعة فورًا
updateClock();

// تحديث كل ثانية
setInterval(updateClock, 1000);
