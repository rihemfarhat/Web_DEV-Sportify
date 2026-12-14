import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCreditCard, faLock, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faTwitter, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import '../style/payment.css';

function Payment() {
    const [paymentMethod, setPaymentMethod] = useState('credit');
    const [cardDetails, setCardDetails] = useState({
        number: '',
        name: '',
        expiry: '',
        cvv: ''
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [receiptData, setReceiptData] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCardDetails(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsProcessing(true);
        
        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);
            
            // Store receipt data
            setReceiptData({
                plan: "basic Plan",
                price: "30dt/month",
                date: new Date().toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                }),
                time: new Date().toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true
                }),
                cardLast4: cardDetails.number.slice(-4),
                transactionId: 'SPT' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0')
            });
        }, 2000);
    };

    const downloadReceipt = () => {
        const input = document.getElementById('receipt');
        html2canvas(input, { 
            scale: 2,
            logging: false,
            useCORS: true
        }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`sportify-receipt-${receiptData.transactionId}.pdf`);
        });
    };

    if (isSuccess) {
        return (
            <div className="payment-container">
                <div className="payment-success">
                    <h2>Payment Successful!</h2>
                    <div className="success-icon">✓</div>
                    
                    <div id="receipt" className="receipt">
                        <div className="receipt-header">
                            <img src={require('../assets/images/logo.png')} alt="Sportify" className="receipt-logo" />
                            <h3>Payment Receipt</h3>
                        </div>
                        
                        <div className="receipt-details">
                            <div className="receipt-row">
                                <span>Transaction ID:</span>
                                <span>{receiptData.transactionId}</span>
                            </div>
                            <div className="receipt-row">
                                <span>Date:</span>
                                <span>{receiptData.date} at {receiptData.time}</span>
                            </div>
                            <div className="receipt-row">
                                <span>Subscription:</span>
                                <span>{receiptData.plan}</span>
                            </div>
                            <div className="receipt-row">
                                <span>Amount:</span>
                                <span>{receiptData.price}</span>
                            </div>
                            <div className="receipt-row">
                                <span>Payment Method:</span>
                                <span>Card ending with {receiptData.cardLast4}</span>
                            </div>
                        </div>
                        
                        <div className="receipt-footer">
                            <p>Thank you for your subscription!</p>
                            <p>For any questions, contact support@sportify.com</p>
                        </div>
                    </div>
                    
                    <div className="receipt-actions">
                        <button onClick={downloadReceipt} className="download-btn">
                            Download Receipt (PDF)
                        </button>
                        <Link to="/" className="return-home-btn">
                            Return to Home
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="home-container">
            <nav className="navbar">
                <Link to="/" className="logo-link">
                    <img src={require('../assets/images/logo.png')} alt="logo" className="logosignup2" />
                </Link>

                <div className="nav-center">
                    <ul className="nav-links">
                        <li><Link to="/TrainingPage">Training</Link></li>
                        <li><Link to="/Nutrition">Nutrition</Link></li>
                        <li><Link to="/news">Blog</Link></li>
                        <li><Link to="/ProductList">Shop</Link></li>
                    </ul>
                </div>

                <div className="nav-right">
                    <div className="nav-coach-cart">
                        <Link to="/CartPage" className="nav-icon">
                            <FontAwesomeIcon icon={faShoppingCart} size="lg" />
                        </Link>
                        <Link to="/login_coach" className="login-btn-coach">Be a coach</Link>
                    </div>

                    <div className="nav-buttons">
                        <Link to="/login" className="login-btn">Start Now</Link>
                    </div>
                </div>
            </nav>

            <div className="payment-container">
                <div className="payment-header">
                    <h1>Complete Your Subscription</h1>
                    <p>basic Plan - 30dt/month</p>
                </div>

                <div className="payment-methods">
                    <button 
                        className={paymentMethod === 'credit' ? 'active' : ''}
                        onClick={() => setPaymentMethod('credit')}
                    >
                        <FontAwesomeIcon icon={faCreditCard} /> Credit Card
                    </button>
                </div>

                <form className="payment-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Card Number</label>
                        <input 
                            type="text" 
                            name="number" 
                            placeholder="1234 5678 9012 3456" 
                            value={cardDetails.number}
                            onChange={handleInputChange}
                            required 
                            maxLength="16"
                        />
                    </div>

                    <div className="form-group">
                        <label>Cardholder Name</label>
                        <input 
                            type="text" 
                            name="name" 
                            placeholder="John Doe" 
                            value={cardDetails.name}
                            onChange={handleInputChange}
                            required 
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Expiration Date</label>
                            <input 
                                type="text" 
                                name="expiry" 
                                placeholder="MM/YY" 
                                value={cardDetails.expiry}
                                onChange={handleInputChange}
                                required 
                                maxLength="5"
                            />
                        </div>

                        <div className="form-group">
                            <label>CVV</label>
                            <input 
                                type="text" 
                                name="cvv" 
                                placeholder="123" 
                                value={cardDetails.cvv}
                                onChange={handleInputChange}
                                required 
                                maxLength="3"
                            />
                        </div>
                    </div>


                    <button type="submit" className="pay-now-btn" disabled={isProcessing}>
                        {isProcessing ? 'Processing...' : 'Pay Now'}
                    </button>
                </form>

                <div className="payment-footer">
                    <p>By continuing, you agree to our <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link>.</p>
                </div>
            </div>

            <footer className="page-footer">
                <div className="footer-container">
                    <div className="footer-section">
                        <h4>About Us</h4>
                        <p>Your fitness journey starts here with our expert guidance and community support.</p>
                    </div>
                    
                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/nutrition">Nutrition</Link></li>
                            <li><Link to="/news">Blog</Link></li>
                            <li><Link to="/ProductList">Shop</Link></li>
                        </ul>
                    </div>
                    
                    <div className="footer-section">
                        <h4>Connect With Us</h4>
                        <div className="social-links">
                            <a href="#"><FontAwesomeIcon icon={faFacebook} /></a>
                            <a href="#"><FontAwesomeIcon icon={faTwitter} /></a>
                            <a href="#"><FontAwesomeIcon icon={faInstagram} /></a>
                            <a href="#"><FontAwesomeIcon icon={faYoutube} /></a>
                        </div>
                    </div>
                </div>
                
                <div className="news-footer-bottom">
                    <p>&copy; 2025 SPORTIFY all in One. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export default Payment;