

export default function Footer() {
  return <>
  <div className="bg-black text-white">
  <div className="w-10/12 mx-auto p-10 space-y-10">

    {/* Title */}
    <div className="p-3">
      <h2 className="text-xl font-semibold">Get The Fresh Cart App</h2>
      <p className="text-gray-300 text-sm">
        We will send you a link. Open it on your phone to download the app.
      </p>
    </div>

    {/* Email + Button */}
    <div className="flex items-center gap-4 p-4">
      <div className="w-9/12">
        <label htmlFor="email" className="block mb-2 text-sm font-medium"></label>
        <input
          type="email"
          id="email"
          className="bg-blue-700 border border-blue-600 text-white text-sm rounded-lg 
                     focus:ring-blue-400 focus:border-blue-400 block w-full px-3 py-2.5 
                     shadow-sm placeholder:text-white"
          placeholder="name@example.com"
          required
        />
      </div>

      {/* Centered Button */}
      <button
        className="flex items-center justify-center bg-blue-700 hover:bg-blue-900 
                   text-white rounded-lg px-5 py-2 border border-blue-700 font-medium">
        Add To Cart
      </button>
    </div>

    {/* Payment + Apps */}
    <div className="flex justify-between items-center pt-6">

      {/* Payment Partners */}
      <div className="flex items-center gap-4">
        <span className="font-medium">Payment Partners</span>
        <div className="flex gap-3 text-3xl">
          <i className="fa-brands fa-cc-apple-pay"></i>
          <i className="fa-brands fa-amazon-pay"></i>
          <i className="fa-brands fa-cc-paypal"></i>
        </div>
      </div>

      {/* App Buttons */}
      <div className="flex items-center gap-4">
        <p>Get deliveries with Fresh Cart</p>

        <button
          className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-900 
                     text-white rounded-lg px-4 py-2 border border-blue-700 font-medium">
          <i className="fa-brands fa-app-store text-lg"></i>
          App Store
        </button>

        <button
          className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-900 
                     text-white rounded-lg px-4 py-2 border border-blue-700 font-medium">
          <i className="fa-brands fa-google-play text-lg"></i>
          Google Play
        </button>
      </div>
    </div>

  </div>
</div>

  </>
}
