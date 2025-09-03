document.addEventListener("DOMContentLoaded", function () {
    const progressBars = document.querySelectorAll(".progress-bar");

    progressBars.forEach(bar => {
        const targetWidth = parseInt(bar.getAttribute("data-percent")); // ดึงค่า %
        let currentWidth = 0;

        // เริ่มจาก 0
        bar.style.width = "0%";
        bar.textContent = "0%";

        // ให้ progress bar วิ่ง + ตัวเลขนับขึ้น
        const interval = setInterval(() => {
            if (currentWidth < targetWidth) {
                currentWidth++;
                bar.style.width = currentWidth + "%";
                bar.textContent = currentWidth + "%";
            } else {
                clearInterval(interval); // หยุดเมื่อถึงค่าเป้าหมาย
            }
        }, 20); // ความเร็ว (20ms ต่อ 1%)
    });
});
