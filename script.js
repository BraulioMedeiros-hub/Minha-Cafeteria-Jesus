// ===========================
// MENU HAMBÚRGUER
// ===========================

const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
        menu.classList.toggle("ativo");
    });
}

// ===========================
// BOTÃO VOLTAR AO TOPO
// ===========================

const btnTopo = document.getElementById("btnTopo");

if (btnTopo) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 200) {
            btnTopo.style.display = "block";
        } else {
            btnTopo.style.display = "none";
        }

    });

    btnTopo.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
