function Topbar() {

  return (

    <div className="bg-white shadow p-5 flex justify-between items-center">

      <h1 className="text-2xl font-bold text-gray-800">
        AI Traffic Forecast Dashboard
      </h1>

      <button className="bg-cyan-500 text-white px-5 py-2 rounded-xl">
        Admin
      </button>

    </div>
  );
}

export default Topbar;