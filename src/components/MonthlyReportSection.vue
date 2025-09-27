<!-- MonthlyReportSection.vue -->
<template>
  <section class="monthly-report-section" data-aos="fade-up">
    <div class="container">
      <div class="report-content">
        <div class="text-column">
          <div class="report-icon">✨</div>
          <h2 class="section-title">Our Monthly Report</h2>
          <p class="section-description">
            Stay updated with our monthly insights on market trends, property performance,
            and investment opportunities. Our data-driven approach ensures you’re always
            informed.
          </p>
          <router-link to="/reports" class="cta-btn"
            >View Full Report <span>→</span></router-link
          >
        </div>
        <div class="chart-column" data-aos="zoom-in" data-aos-delay="200">
          <div class="chart-container">
            <canvas ref="chartCanvas"></canvas>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref, onUnmounted } from "vue";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

const chartCanvas = ref(null);
let chartInstance = null;

const data = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May"],
  datasets: [
    {
      label: "Property Sales",
      data: [12, 19, 25, 22, 30],
      borderColor: "#38b6ff", // Your primary color
      backgroundColor: "rgba(56, 182, 255, 0.2)",
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 5,
      pointHoverRadius: 7,
    },
    {
      label: "Market Value",
      data: [8, 15, 20, 18, 25],
      borderColor: "#ff7a38", // Accent coral
      backgroundColor: "rgba(255, 122, 56, 0.2)",
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 5,
      pointHoverRadius: 7,
    },
    {
      label: "Inquiries",
      data: [5, 10, 15, 12, 20],
      borderColor: "#1d4ed8", // Secondary color
      backgroundColor: "rgba(29, 78, 216, 0.2)",
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 5,
      pointHoverRadius: 7,
    },
  ],
};

onMounted(() => {
  const ctx = chartCanvas.value.getContext("2d");
  chartInstance = new Chart(ctx, {
    type: "line",
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { color: "#e0e0e0", borderColor: "#e0e0e0" },
          ticks: { color: "#2d3748" },
        },
        y: {
          beginAtZero: true,
          grid: { color: "#e0e0e0", borderColor: "#e0e0e0" },
          ticks: { color: "#2d3748", stepSize: 5, max: 35 },
        },
      },
      plugins: {
        legend: {
          position: "top",
          labels: { color: "#2d3748", font: { size: 12 } },
        },
        tooltip: {
          mode: "index",
          intersect: false,
          backgroundColor: "#ffffff",
          titleColor: "#2d3748",
          bodyColor: "#2d3748",
          borderColor: "#e0e0e0",
          borderWidth: 1,
        },
      },
      hover: { mode: "nearest", intersect: true },
    },
  });
});

onUnmounted(() => {
  if (chartInstance) chartInstance.destroy();
});
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&family=Playfair+Display:wght@600;700&display=swap");

:root {
  --lp-c-white: #ffffff;
  --lp-c-primary: #38b6ff; /* Sky Blue */
  --lp-c-secondary: #1d4ed8; /* Deep Indigo */
  --lp-c-accent-coral: #ff7a38; /* Vibrant Coral */
  --lp-c-accent-lightgray: #f8fafc; /* Soft Light Gray */
  --lp-c-accent-darkgray: #2d3748; /* Dark Gray */
  --lp-c-accent-gold: #e8b923; /* Gold */
  --lp-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  --lp-transition: all 0.3s ease-in-out;
}

.monthly-report-section {
  background: #f0f4f8; /* Light gradient-like background */
  padding: 6rem 0;
  position: relative;
  overflow: hidden;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
  width: 100%;
  box-sizing: border-box;
}

.report-content {
  display: flex;
  gap: 4rem;
  max-width: 1200px;
  margin: 0 auto;
}

.text-column {
  flex: 1;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.report-icon {
  font-size: 2.5rem;
  color: var(--lp-c-primary);
  margin-bottom: 1rem;
}

.section-title {
  font-family: "Playfair Display", serif;
  font-size: clamp(2.5rem, 6vw, 3.5rem);
  font-weight: 700;
  background: linear-gradient(
    to right,
    var(--lp-c-primary),
    var(--lp-c-accent-gold)
  ); /* 3D gradient effect */
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 3px 6px rgba(0, 0, 0, 0.1); /* Subtle 3D shadow */
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
}

.section-description {
  font-family: "Poppins", sans-serif;
  font-size: clamp(1rem, 2vw, 1.2rem);
  color: var(--lp-c-accent-darkgray);
  line-height: 1.8;
  margin-bottom: 2.5rem;
  max-width: 500px;
}

.chart-column {
  flex: 1;
  min-height: 300px;
  position: relative;
  width: 100%;
}

.chart-container {
  width: 100%;
  height: 100%; /* Dynamic height to match text column */
  background: var(--lp-c-white);
  border-radius: 15px;
  box-shadow: var(--lp-shadow);
  overflow: hidden;
  transform: perspective(1000px) rotateY(0deg);
  transition: var(--lp-transition);
}

.chart-column:hover .chart-container {
  transform: perspective(1000px) rotateY(2deg);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}

.cta-btn {
  align-self: flex-start;
  padding: 12px 24px;
  background: var(--lp-c-primary);
  color: var(--lp-c-white);
  font-family: "Poppins", sans-serif;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: 50px;
  transition: var(--lp-transition);
  display: inline-flex;
  align-items: center;
  box-shadow: var(--lp-shadow);
}

.cta-btn:hover {
  background: var(--lp-c-accent-coral);
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

.cta-btn span {
  font-size: 1.2rem;
  margin-left: 8px;
}

/* Responsive */
@media (max-width: 1024px) {
  .report-content {
    flex-direction: column;
  }
  .chart-container {
    height: 250px; /* Fallback height for stacked layout */
  }
}

@media (max-width: 768px) {
  .monthly-report-section {
    padding: 1rem 0;
    overflow-x: hidden;
  }
  .container {
    padding: 0 0.5rem;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    margin: 0;
  }
  .report-content {
    flex-direction: column;
    gap: 1.5rem;
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
  }
  .text-column {
    padding: 1rem;
    width: 100%;
    box-sizing: border-box;
    text-align: center;
  }
  .report-icon {
    font-size: 2rem;
    margin-bottom: 0.8rem;
  }
  .section-title {
    font-size: clamp(1.5rem, 5vw, 2rem);
    margin-bottom: 1rem;
    padding: 0 1rem;
  }
  .section-description {
    font-size: clamp(0.85rem, 2.5vw, 0.95rem);
    line-height: 1.5;
    max-width: 100%;
    margin: 0 auto 1.5rem;
    padding: 0 1rem;
  }
  .chart-column {
    min-height: 200px;
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
  }
  .chart-container {
    height: 200px;
    width: 100%;
    border-radius: 10px;
    box-sizing: border-box;
  }
  .cta-btn {
    padding: 8px 16px;
    font-size: 0.9rem;
    margin: 0 auto;
    display: block;
    text-align: center;
  }
  .cta-btn span {
    font-size: 1rem;
    margin-left: 6px;
  }
}
</style>
