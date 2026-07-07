/* ==========================================================
   STILL HEART
   REPORT
   ========================================================== */

function GECreateReport(){

    const report = {};

    document
        .querySelectorAll("[data-report]")
        .forEach(field=>{

            report[field.dataset.report] = field.value;

        });

    return report;

}