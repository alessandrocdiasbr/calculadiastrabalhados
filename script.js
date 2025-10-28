document.getElementById('calculateBtn').addEventListener('click', () => {
    const startDateInput = document.getElementById('startDate').value;
    const endDateInput = document.getElementById('endDate').value;
    const resultDiv = document.getElementById('result');

    if (!startDateInput || !endDateInput) {
        resultDiv.innerHTML = '<p style="color: red;">Por favor, preencha as duas datas.</p>';
        return;
    }

    const startDate = new Date(startDateInput);
    const endDate = new Date(endDateInput);

    if (startDate > endDate) {
        resultDiv.innerHTML = '<p style="color: red;">A data de início não pode ser posterior à data final.</p>';
        return;
    }

    let years = endDate.getFullYear() - startDate.getFullYear();
    let months = endDate.getMonth() - startDate.getMonth();
    let days = endDate.getDate() - startDate.getDate();

   
    if (days < 0) {
        months--;
       
        const lastDayOfPreviousMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 0).getDate();
        days += lastDayOfPreviousMonth;
    }

   
    if (months < 0) {
        years--;
        months += 12;
    }

    const yearText = years > 1 ? 'anos' : 'ano';
    const monthText = months > 1 ? 'meses' : 'mês';
    const dayText = days > 1 ? 'dias' : 'dia';

    resultDiv.innerHTML = `<p>${years} ${yearText}, ${months} ${monthText} e ${days} ${dayText}</p>`;
});
