// Simple demo logic: builds a JSON payload from the visible fields
// and generates a QR via a public QR image endpoint.
(function(){
  const $ = (sel)=>document.querySelector(sel);
  const navBtn = $("#menuToggle");
  const navList = $("#navList");
  navBtn?.addEventListener("click", ()=>{
    const expanded = navBtn.getAttribute("aria-expanded")==="true";
    navBtn.setAttribute("aria-expanded", String(!expanded));
    navList.classList.toggle("show");
  });

  const state = {
    lastName: $("#lastName").textContent.trim(),
    firstName: $("#firstName").textContent.trim(),
    fatherName: $("#fatherName").textContent.trim(),
    dob: $("#dob").textContent.trim(),
    idNumber: $("#idNumber").textContent.trim(),
    amka: $("#amka").textContent.trim(),
    issuedAt: new Date().toISOString()
  };

  const setFieldsFromState = () => {
    $("#lastName").textContent = state.lastName;
    $("#firstName").textContent = state.firstName;
    $("#fatherName").textContent = state.fatherName;
    $("#dob").textContent = state.dob;
    $("#idNumber").textContent = state.idNumber;
    $("#amka").textContent = state.amka;
  };

  const payloadObj = () => ({
    type: "demo.govgr.identity",
    version: 1,
    data: {
      lastName: state.lastName,
      firstName: state.firstName,
      fatherName: state.fatherName,
      dob: state.dob,
      idNumber: state.idNumber,
      amka: state.amka
    },
    meta: {
      issuedAt: state.issuedAt,
      disclaimer: "DEMO — όχι επίσημη επαλήθευση"
    }
  });

  const payloadStr = () => JSON.stringify(payloadObj());

  const updateQR = () => {
    const data = encodeURIComponent(payloadStr());
    // Public QR image API — suitable for demo usage
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${data}`;
    $("#qrImg").src = url;
    $("#payloadOut").textContent = JSON.stringify(payloadObj(), null, 2);
  };

  $("#btnGenerate").addEventListener("click", updateQR);
  $("#btnCopy").addEventListener("click", async ()=>{
    try{
      await navigator.clipboard.writeText(payloadStr());
      $("#btnCopy").textContent = "Αντιγράφηκε!";
      setTimeout(()=>$("#btnCopy").textContent="Αντιγραφή payload", 1200);
    }catch(e){ alert("Αδυναμία αντιγραφής"); }
  });
  $("#btnPrint").addEventListener("click", ()=>window.print());
  $("#btnPreview").addEventListener("click", ()=>{
    $("#payloadOut").textContent = JSON.stringify(payloadObj(), null, 2);
  });

  // Edit form
  const form = $("#editForm");
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    state.lastName = fd.get("lastName").toString().trim();
    state.firstName = fd.get("firstName").toString().trim();
    state.fatherName = fd.get("fatherName").toString().trim();
    state.dob = fd.get("dob").toString().trim();
    state.idNumber = fd.get("idNumber").toString().trim();
    state.amka = fd.get("amka").toString().trim();
    setFieldsFromState();
    updateQR();
  });
})();