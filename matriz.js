let painel = document.getElementById("painel");
painel.style.display = 'none';

function det() {
    let a11 = parseInt(document.getElementById("a11").value);
    let a12 = parseInt(document.getElementById("a12").value);
    let a13 = parseInt(document.getElementById("a13").value);
    let a14 = parseInt(document.getElementById("a14").value);

    let a21 = parseInt(document.getElementById("a21").value);
    let a22 = parseInt(document.getElementById("a22").value);
    let a23 = parseInt(document.getElementById("a23").value);
    let a24 = parseInt(document.getElementById("a24").value);

    let a31 = parseInt(document.getElementById("a31").value);
    let a32 = parseInt(document.getElementById("a32").value);
    let a33 = parseInt(document.getElementById("a33").value);
    let a34 = parseInt(document.getElementById("a24").value);

    let a41 = parseInt(document.getElementById("a41").value);
    let a42 = parseInt(document.getElementById("a42").value);
    let a43 = parseInt(document.getElementById("a43").value);
    let a44 = parseInt(document.getElementById("a44").value);

    const matriz = [
        [a11, a12, a13, a14],
        [a21, a22, a23, a24],
        [a31, a32, a33, a34],
        [a41, a42, a43, a44]
    ]

    let det11 = a22 * a33 * a33 + a23 * a34 * a42 + a24 * a32 * a43 - a24 * a33 * a42 - a23 * a32 * a44 - a22 * a34 * a43
    let A11 = (-1) ** (1 + 1) * (det11)

    let det12 = a21 * a33 * a44 + a23 * a34 * a41 + a24 * a31 * a43 - a24 * a33 * a41 - a23 * a31 * a44 - a21 * a34 * a43
    let A12 = (-1) ** (1 + 2) * (det12)

    let det13 = a21 * a32 * a44 + a22 * a34 * a41 + a24 * a31 * a42 - a24 * a32 * a41 - a22 * a31 * a44 - a21 * a34 * a42
    let A13 = (-1) ** (1 + 3) * (det13)

    let det14 = a21 * a32 * a43 + a22 * a33 * a41 + a23 * a31 * a42 - a23 * a32 * a41 - a22 * a31 * a43 - a21 * a33 * a42
    let A14 = (-1) ** (1 + 4) * (det14)

    let detT = a11 * A11 + a12 * A12 + a13 * A13 + a14 * A14
    console.log("Determinante = " + detT)

    document.getElementById("painel").value = "O determinante vale " + detT;

    document.getElementById("painel").style.display = '';
}