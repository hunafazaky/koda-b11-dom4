const label = document.createElement("label");
const input = document.createElement("input");
const div = document.createElement("div");
const form = document.createElement("form");
const h1 = document.createElement("h1");
const p = document.createElement("p");
const button = document.createElement("button");

// Data
const list = [
  {
    labelFor: "name",
    question: "Siapa nama anda?",
    inputType: "text"
  },
  {
    labelFor: "age",
    question: "Berapa umur anda?",
    inputType: "number"
  },
  {
    labelFor: "sex",
    question: "Apa jenis kelamin anda?",
    inputType: "radio",
    value: ["Laki-laki", "Perempuan"]
  },
  {
    labelFor: "cigarette",
    question: "Apakah anda perokok?",
    inputType: "radio",
    value: ["Ya", "Tidak"]
  },
  {
    labelFor: "brand",
    question: "Jika anda perokok, rokok apa yang pernah anda coba?",
    inputType: "checkbox",
    value: ["Gudang Garam Filter", "Lucky Strike", "Malboro", "Esse"]
  }
];

h1.textContent = "Form Survey Perokok Aktif";
p.textContent =
  "Ini adalah survey untuk mengetahui kebiasaan merokok, tolong jawab dengan jujur.";

const divHeader = div.cloneNode(false);
divHeader.append(h1);
divHeader.append(p);
form.append(divHeader);

list.forEach((item, index) => {
  if (item.inputType === "text" || item.inputType === "number") {
    // Clone
    const temp = div.cloneNode(false);
    const tempDiv = div.cloneNode(false);
    const tempLabel = label.cloneNode(false);
    const tempInput = input.cloneNode(false);

    // Set Attr
    tempLabel.setAttribute("for", item.labelFor);
    tempLabel.textContent = item.question;
    tempInput.setAttribute("type", item.inputType);
    tempInput.setAttribute("name", item.labelFor);
    tempInput.setAttribute("id", item.labelFor);

    // Append
    tempDiv.append(tempLabel);
    temp.append(tempDiv);
    temp.append(tempInput);
    form.append(temp);
  }
  if (item.inputType === "radio") {
    // Clone
    const temp = div.cloneNode(false);
    const tempDiv = div.cloneNode(false);
    const tempLabel = label.cloneNode(false);

    // Set Attr
    tempLabel.textContent = item.question;
    tempDiv.append(tempLabel);
    temp.append(tempDiv);

    item.value.forEach((val) => {
      const tempInput = input.cloneNode(false);
      const tempLabel = label.cloneNode(false);
      tempInput.setAttribute("type", item.inputType);
      tempInput.setAttribute("name", item.labelFor);
      tempInput.setAttribute("id", val);
      tempLabel.setAttribute("for", val);
      tempLabel.textContent = val;
      temp.append(tempInput);
      temp.append(tempLabel);
    });

    // Append
    form.append(temp);
  }
  if (item.inputType === "checkbox") {
    // Clone
    const temp = div.cloneNode(false);
    const tempDiv = div.cloneNode(false);
    const tempLabel = label.cloneNode(false);

    // Set Attr
    tempLabel.textContent = item.question;
    tempDiv.append(tempLabel);
    temp.append(tempDiv);

    item.value.forEach((val) => {
      const tempDiv = div.cloneNode(false);
      const tempInput = input.cloneNode(false);
      const tempLabel = label.cloneNode(false);

      const id = val.toLowerCase().split(" ").join("-");
      tempInput.setAttribute("type", item.inputType);
      tempInput.setAttribute("name", item.labelFor);
      tempInput.setAttribute("id", id);
      tempLabel.setAttribute("for", id);
      tempLabel.textContent = val;
      tempDiv.append(tempInput);
      tempDiv.append(tempLabel);
      temp.append(tempDiv);
    });

    // Append
    form.append(temp);
  }
});

// Clone
const divFooter = div.cloneNode(false);
const btnSubmit = button.cloneNode(false);
const btnReset = button.cloneNode(false);

// Set Atr
btnSubmit.setAttribute("type", "submit");
btnReset.setAttribute("type", "reset");

// Set content
btnSubmit.textContent = "Submit";
btnReset.textContent = "Reset";

// Append
divFooter.append(btnSubmit);
divFooter.append(btnReset);
form.append(divFooter);

document.body.prepend(form);
