

const Footer = () => {
  return (
    <footer className="bg-gray-100  py-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-wrap justify-around">
        <div className="w-full sm:w-1/2 lg:w-1/4 mb-6 sm:mb-0">
          <h4 className="text-lg font-semibold mb-4">About Us</h4>
          <p>Our mission is to save lives by connecting donors with those in need of blood.</p>
        </div>
        <div className="w-full sm:w-1/2 lg:w-1/4 mb-6 sm:mb-0">
          <h4 className="text-lg font-semibold mb-4">Useful Links</h4>
          <ul>
            <li className="mb-2"><a href="#Home" className="hover:underline">Home</a></li>
            <li className="mb-2"><a href="#AboutUs" className="hover:underline">About Us</a></li>
            <li className="mb-2"><a href="#ContactUs" className="hover:underline">Contact Us</a></li>
            <li className="mb-2"><a href="#Policy" className="hover:underline">Policy</a></li>
          </ul>
        </div>
        <div className="w-full sm:w-1/2 lg:w-1/4 mb-6 sm:mb-0">
          <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
          <p>Email: support@bloodbank.com</p>
          <p>Phone: 09793884022 </p>
          <p>Address: Info Myanmar University, Kamaryut, Yangon </p>
        </div>
        <div className="w-full sm:w-1/2 lg:w-1/4">
          <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-2xl"><i className="fab fa-facebook-f"></i></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-2xl"><i className="fab fa-twitter"></i></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-2xl"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-4 text-red-700">
        <p className="text-center">&copy; 2024 Blood Bank Management System. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;