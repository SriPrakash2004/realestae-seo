async function loadComponent(id, file) {

    const element = document.getElementById(id);

    if (!element) return;

    try {

        const response = await fetch(file);

        if (!response.ok) {
            throw new Error("Component not found");
        }

        const html = await response.text();

        element.innerHTML = html;

    } catch (error) {

        element.innerHTML = `
            <div style="padding:20px;color:red;">
                Failed to load ${file}
            </div>
        `;

        console.error(error);

    }

}

document.addEventListener("DOMContentLoaded", () => {

    loadComponent("navbar", "/navbar.html");

});