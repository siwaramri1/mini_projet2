document.addEventListener("DOMContentLoaded", () => {

  /* KPI DYNAMIQUE */
  const kpiUsers = document.getElementById("kpiUsers");
  const kpiRevenue = document.getElementById("kpiRevenue");
  const kpiOrders = document.getElementById("kpiOrders");
  const kpiResponse = document.getElementById("kpiResponse");

  function updateKPIs() {
    kpiUsers.textContent = Math.floor(Math.random() * 15000 + 5000);
    kpiRevenue.textContent = "€" + (Math.random() * 100000).toFixed(0);
    kpiOrders.textContent = Math.floor(Math.random() * 3000 + 500);
    kpiResponse.textContent = (Math.random() * 5).toFixed(1) + "s";
  }
  updateKPIs();
  setInterval(updateKPIs, 10000); // mise à jour toutes les 10s

  /*REVENUE CHART */
  const revenueChart = new Chart(document.getElementById('revenueChart'), {
    type: 'line',
    data: {
      labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      datasets: [
        { label: 'Revenue', data: [12000,15000,14000,17000,18000,20000,21000,19000,23000,25000,24000,28000], borderWidth:2, tension:0.35, fill:true, borderColor:'rgba(88, 64, 255, 1)', backgroundColor:'rgba(88, 64, 255, 0.08)', pointRadius:0 },
        { label: 'Profit', data: [4000,5200,4800,6000,6200,7000,7200,6800,7600,8200,8000,9000], borderWidth:2, tension:0.35, fill:true, borderColor:'rgba(16, 185, 129, 1)', backgroundColor:'rgba(16, 185, 129, 0.06)', pointRadius:0 }
      ]
    },
    options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{y:{ticks:{callback:v=>'€'+v/1000+'k'}}} }
  });


  const revenueButtons = document.querySelectorAll('.revenue-card .chip');
  const revenueDataSets = {
    "7D": {
      labels: ['Day 24','Day 25','Day 26','Day 27','Day 28','Day 29','Day 30'],
      revenue: [15000, 16000, 14000, 17000, 18000, 20000, 19000],
      profit: [4000, 4200, 3800, 4500, 4700, 5200, 5000]
    },
    "30D": {
      labels: Array.from({length:30}, (_,i)=>`Day ${i+1}`),
      revenue: Array.from({length:30}, ()=>Math.floor(Math.random()*10000 + 15000)),
      profit: Array.from({length:30}, ()=>Math.floor(Math.random()*4000 + 4000))
    },
    "1Y": {
      labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      revenue: [120000,150000,140000,170000,180000,200000,210000,190000,230000,250000,240000,280000],
      profit: [40000,52000,48000,60000,62000,70000,72000,68000,76000,82000,80000,90000]
    }
  };

  revenueButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      revenueButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const period = btn.textContent.trim();
      const dataSet = revenueDataSets[period];
      revenueChart.data.labels = dataSet.labels;
      revenueChart.data.datasets[0].data = dataSet.revenue;
      revenueChart.data.datasets[1].data = dataSet.profit;
      revenueChart.update();
    });
  });

  /*USER GROWTH CHART */
  const usersChart = new Chart(document.getElementById('usersChart'), {
    type: 'bar',
    data: { labels:['Day 24','Day 25','Day 26','Day 27','Day 28','Day 29','Day 30'], datasets:[{label:'Users', data:[45,78,60,55,70,98,120], borderRadius:6}]},
    options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}}}
  });

  /*ORDERS DONUT CHART */
  const ordersDonut = new Chart(document.getElementById('ordersDonut'), {
    type:'doughnut',
    data:{labels:['Completed','Processing','Pending','Cancelled'], datasets:[{data:[58,20,12,10], backgroundColor:['#10B981','#6366F1','#FACC15','#EF4444']}]},
    options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}}}
  });

  /*FILTRAGE TABLEAU RECENT ORDERS + DONUT DYNAMIQUE */
  const statusFilter = document.getElementById("statusFilter");
  const tableBody = document.getElementById("ordersTableBody");
  const rows = Array.from(tableBody.querySelectorAll("tr"));

  function filterOrders() {
    const selectedStatus = statusFilter.value;
    const statusCount = { completed:0, pending:0, cancelled:0, processing:0 };

    rows.forEach(row => {
      const statusCell = row.querySelector(".status").textContent.toLowerCase();
      row.style.display = (selectedStatus === "all" || statusCell === selectedStatus) ? "" : "none";
      if (row.style.display !== "none") {
        if (statusCount[statusCell] !== undefined) statusCount[statusCell]++;
      }
    });

    if (selectedStatus === "all") {
      ordersDonut.data.datasets[0].data = [
        statusCount.completed,
        statusCount.processing,
        statusCount.pending,
        statusCount.cancelled
      ];
    } else {
      ordersDonut.data.datasets[0].data = [
        selectedStatus === 'completed' ? statusCount.completed : 0,
        selectedStatus === 'processing' ? statusCount.processing : 0,
        selectedStatus === 'pending' ? statusCount.pending : 0,
        selectedStatus === 'cancelled' ? statusCount.cancelled : 0
      ];
    }
    ordersDonut.update();
  }

  statusFilter.addEventListener("change", filterOrders);
  filterOrders();

});
