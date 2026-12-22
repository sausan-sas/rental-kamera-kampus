$(function () {
  console.log("jQuery versi:", $.fn.jquery);

  function status(kelas, teks) {
    $("#status").removeClass().addClass("alert " + kelas).text(teks);
  }

  function muat() {
    status("alert-info", "Memuat alat…");
    $.getJSON("data/produk.json")
      .done(function (data) {
        $("#grid").empty();
        $.each(data, function (i, p) {
          var $isi = $("<div>").addClass("card-body")
            .append($("<h2>").addClass("h5").text(p.nama))
            .append($("<p>").text("Rp" + p.harga.toLocaleString("id-ID") + " per hari"));
          $("<div>").addClass("col-md-6 col-xl-4")
            .append($("<div>").addClass("card h-100 produk").append($isi))
            .appendTo("#grid");
        });
        status("alert-success", data.length + " alat berhasil dimuat (jQuery).");
      })
      .fail(function () { status("alert-danger", "Gagal memuat data."); });
  }

  $("#btn-muat").on("click", muat);
  $("#btn-tandai").on("click", function () { $(".produk").toggleClass("border-primary shadow"); });
  muat();
});
