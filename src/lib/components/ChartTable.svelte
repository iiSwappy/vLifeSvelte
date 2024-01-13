<script lang="ts">
import {registerables,Chart} from 'chart.js/auto';
	import { graphDays } from '../lib/stores';
Chart.register(...registerables);
$: myChart = (()=>{
    return {
        locale: 'ro',
        type: 'line',
        responsive: true,
        maintainAspectRatio: false,
        aspectRatio: 1,
        plugins: {
        tooltip: {
          enabled: true,
          titleColor: "#0026ff",
          backgroundColor: "#00dcff",
          caretPadding: 15,
          bodyColor: "#e3dcdb",
          footerColor: "#0026ff",
          usePointStyle: true,
          callbacks: {
            labelPointStyle: function (context:any) {
              return {
                backgroundColor: "#009372",
                borderColor: "#000dff",
                borderWidth: 5,
                borderDash: [2, 2],
                borderRadius: 5,
              };
            },
            labelColor: function (context:any) {
              return {
                borderColor: "#000dff",
                backgroundColor: "#009372",
                borderWidth: 3,
                borderDash: [2, 2],
                borderRadius: 5,
              };
            },
            label: function (context:any) {
              let label = context.dataset.label || "";

              if (label) {
                label += ": ";
              }
              if (context.parsed.y !== null) {
                label += new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                }).format(context.parsed.y);
              }
              return label;
            },
          },
          position: "nearest",
          padding: {
            right: 10,
            top: 10,
            left: 10,
            bottom: 10,
          },
        },
        filler: {
          drawTime: "beforeDatasetsDraw",
        },
        legend: {
          labels: {
            color: "#009372",
            font: {
              size: 15,
              family: "Inter",
              weight: "400",
            },
          },
          display: true,
          align: "center",
        },
      },
      scales: {
        y: {
          axis: "y",
          type: "linear",
          display: true,
          title: "Test",
          beginAtZero: true,
          ticks: {
            stepSize: 50,
          },
          grid: {
            display: false,
          },
        },
        x: {
          axis: "x",
          offset: true,
          border: {
            color: "#000dff",
            width: 5,
          },
          beforeBuildTicks: function (scale:any) {
            scale.options.ticks.minor = {
              autoSkip: false,
            };
          },
          ticks: {
            color: "#00fff7",
            offset: false,
            
            font: {
              size: 14,
              family: "Inter",
              weight: "400",
            },
          },
          display: true,
          grid: {
            display: false,
          },
        },
        },
    }
})
$: chartData = (() => {
    const day_earnings = $graphDays;
    let labels = [];
    const months = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];
    for (let i = 6; i > -1; i--) {
        let days = i; // Days you want to subtract
    let date = new Date();
    let last = new Date(date.getTime() - days * 24 * 60 * 60 * 1000);
    let day = last.getDate();
    let month = last.getMonth();

    labels.push(day + " " + months[month]);
    }
    return {labels: labels,datasets: [
        {
            type: 'line',
          data: [
            day_earnings[0],
            day_earnings[1],
            day_earnings[2],
            day_earnings[3],
            day_earnings[4],
            day_earnings[5],
            day_earnings[6],
          ],
          backgroundColor: 'rgba(0,0,0,0.8)',
          font: {
            size: 15,
            family: "Inter",
            weight: "200",
          },
          hoverBackgroundColor: "#009372",
          hoverBorderWidth: 2,
          borderColor: "#009372",
          borderWidth: 2,
          callback: function (value:any, index:number, values:any) {
            return value + " $";
          },
          showLine: true,
          hoverBorderColor: "#0026ff",
          tension: 0.25,
          fill: false,
          pointBackgroundColor: "#009372",
          pointRadius: 4,
          pointHoverRadius: 10,
        },
      ]}
})
</script>
<div class="mt-2 justify-center">
    <canvas class="ml-2 md:max-w-xl lg:max-w-2xl xl:max-w-3xl" id="myChart"></canvas>
</div>