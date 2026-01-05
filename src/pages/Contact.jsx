export const Contact = () => {
    const handleFormSubmit = (formData) => {
        // console.log(formData.entries());
        const formInputData = Object.fromEntries(formData.entries());
        console.log(formInputData);
    };

    return <section className="section-contact">
        <h2 className="container-title"> Contact Us</h2>
        <div className="contact-wrapper container" >
        
        <form action={handleFormSubmit}>
            <input 
            type="text" 
            required 
            className="form-control"
            autoComplete="off" 
            placeholder="Enter your name" 
            name="username"
            />
            <input 
            type="email" 
            required 
            className="form-control"
            autoComplete="off" 
            placeholder="Enter your email" 
            name="email"
            />
            <textarea  
            required 
            row="10"
            className="form-control"
            autoComplete="off" 
            placeholder="Enter your message" 
            name="message">
            </textarea>
            <button type="submit" value="send">
                Send
            </button>
        </form>
        </div>
    </section>
};