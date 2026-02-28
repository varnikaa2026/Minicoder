async function test() {

    let code = document.querySelector("textarea").value;

    let response = await fetch("http://localhost:3000/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ code: code })
    });

    let data = await response.json();

    alert(data.result);
}