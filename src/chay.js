/* KHỞI ĐỘNG */
moSo();if(!LOADFAIL)noteSeen();draw(1);imgInit();
// Mở máy qua đêm: sang ngày mới thì tải lại để tuổi, hạn thẻ tính theo ngày mới
setInterval(()=>{if(isoD(new Date())!==todayISO&&!cur().d&&!document.querySelector(".hop"))location.reload()},60000);
