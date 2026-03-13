import React from "react";

function Contact() {
  return (
    <>
      <div className="container  search-card bg-white p-4 mt-5">
        <h4 className="mb-3 text-center overflow-y-hidden">Contact us</h4>
        <form>
          {/* Departure City */}
           <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input type="text" name="name" id="" className="form-control" placeholder="Enter your name"/>
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input type="email" name="email" id="" className="form-control" placeholder="Enter you email"/>
          </div>
          <div className="mb-3">
            <label htmlFor="comment" className="form-label">
              Any Comments
            </label>
            <textarea
              type="textarea"
              id="comment"
              className="form-control"
              placeholder="Enter your message"
            />
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary">
              Send Now
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Contact;
