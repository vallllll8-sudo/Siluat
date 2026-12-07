fetch("header.html?v=4")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Не удалось загрузить шапку");
    }
    return response.text();
  })
  .then((html) => {
    document.getElementById("header").innerHTML = html;
    document.dispatchEvent(new Event("headerLoaded"));
  })
  .catch((error) => console.error(error));
