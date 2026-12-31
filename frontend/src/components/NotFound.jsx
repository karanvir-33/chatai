import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      className="vh-100 overflow-hidden d-flex align-items-center justify-content-center screenSurface"
    >
      <div className="container">
        <div className="row justify-content-center">
          <div
            className="col-12 text-center px-2 py-4 md:p-5 rounded-9 notFoundCard"
          >
            <h1 className="my-3 md:my-5 fs-2 md:fs-1 fg-white">404 Not Found</h1>
            <p className="fg-secondary">
              Sorry, the page you are looking for does not exist.
            </p>
            <Link to="/" className="btn bg-primary fg-white mt-2">
              Go back home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;