import MainLayout from "../layouts/MainLayout";

function UploadPage() {

  return (

    <MainLayout>

      <h1 className="text-4xl font-bold text-gray-800">

        Upload Dataset

      </h1>

      <p className="text-gray-500 mt-2">

        Upload traffic dataset for AI forecasting

      </p>



      <div className="bg-white rounded-2xl shadow p-10 mt-10">

        <input
          type="file"
          className="border p-4 rounded-xl w-full"
        />



        <button className="bg-cyan-500 text-white px-6 py-3 rounded-2xl mt-6">

          Upload Dataset

        </button>

      </div>

    </MainLayout>
  );
}

export default UploadPage;