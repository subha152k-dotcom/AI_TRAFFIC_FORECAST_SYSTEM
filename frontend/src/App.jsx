import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import DashboardPage from "./pages/DashboardPage";
import ForecastPage from "./pages/ForecastPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import AlertsPage from "./pages/AlertsPage";
import HeatmapPage from "./pages/HeatmapPage";
import PredictionHistoryPage from "./pages/PredictionHistoryPage";
import ModelComparisonPage from "./pages/ModelComparisonPage";
import UploadPage from "./pages/UploadPage";
import LogsPage from "./pages/LogsPage";
import LoginPage from "./pages/LoginPage";
function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Navigate to="/dashboard" />}
        />



        <Route
          path="/dashboard"
          element={<DashboardPage />}
        />

<Route
  path="/login"
  element={<LoginPage />}
/>

        <Route
          path="/forecast"
          element={<ForecastPage />}
        />



        <Route
          path="/analytics"
          element={<AnalyticsPage />}
        />



        <Route
          path="/alerts"
          element={<AlertsPage />}
        />



        <Route
          path="/heatmap"
          element={<HeatmapPage />}
        />



        <Route
          path="/prediction-history"
          element={<PredictionHistoryPage />}
        />



        <Route
          path="/model-comparison"
          element={<ModelComparisonPage />}
        />



        <Route
          path="/upload"
          element={<UploadPage />}
        />



        <Route
          path="/logs"
          element={<LogsPage />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;