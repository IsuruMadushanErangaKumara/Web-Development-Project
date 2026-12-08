import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import './Services.css';

const SERVICES_DATA = [
  { id: 1, name: "Hair Cut D/M - Shenya", price: 4000, img: "artist1.jpg" },
  { id: 2, name: "Color & Style - Anjali", price: 7500, img: "artist2.jpg" },
  { id: 3, name: "Keratin Treatment - Ayan", price: 12000, img: "artist4.jpg" },
  { id: 4, name: "Manicure & Pedicure - Ishini", price: 3500, img: "artist3.jpg" },
  { id: 5, name: "Deep Cleansing Facial - Devon", price: 5000, img: "artist5.jpg" },
];

const TIME_SLOTS = [
  "9:00 AM", "9:45 AM", "10:30 AM", "11:15 AM",
  "12:00 PM", "1:00 PM", "1:45 PM", "2:30 PM",
  "3:15 PM", "4:00 PM", "4:45 PM"
];

const Services = () => {
  const navigate = useNavigate();
  const { user, showModal } = useContext(ShopContext);

  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedGender, setSelectedGender] = useState(null);
  const [currentCalendarDate, setCurrentCalendarDate] = useState(new Date());
  const [isTermsAgreed, setIsTermsAgreed] = useState(false);
  
  const [billingInfo, setBillingInfo] = useState({
    name: user?.name || "", 
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    postal: "",
    city: ""
  });

  // --- Logic Helpers ---

  const handleStepNavigation = (num) => {
    if (num > step && !isStepValid(step)) {
      showModal("Please complete all selections in the current step.", "Error");
      return;
    }
    setStep(num);
  };

  const isStepValid = (currentStep) => {
    if (currentStep === 1) return selectedService !== null;
    if (currentStep === 2) return selectedDate && selectedTime && selectedGender;
    return true;
  };

  const changeMonth = (delta) => {
    setCurrentCalendarDate(new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() + delta, 1));
  };

  // --- PAYMENT HANDLING ---
  const handlePayment = () => {
    // 1. Authentication Check
    if (!user) {
        showModal("Please Sign In to book an appointment.", "Error");
        navigate('/login');
        return;
    }

    // 2. Format Name
    const nameParts = billingInfo.name.trim().split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || '.';

    // 3. Prepare Customer Data
    const customerData = {
        firstName: firstName,
        lastName: lastName,
        email: billingInfo.email,
        phone: billingInfo.phone,
        address: billingInfo.address,
        city: billingInfo.city
    };

    // 4. Create Description
    const formattedDate = selectedDate ? selectedDate.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
    const itemDescription = `${selectedService} (${formattedDate} @ ${selectedTime})`;

    // 5. Navigate to Payment
    navigate('/payment', { 
        state: { 
            total: selectedPrice, 
            items: itemDescription,
            customer: customerData,
            type: 'booking',
            bookingDetails: { 
                service: selectedService,
                date: formattedDate,
                time: selectedTime
            }
        } 
    });
  };

  // --- Calendar Generator ---
  const renderCalendarDays = () => {
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Create 'today' date with time zeroed out for accurate comparison
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const days = [];
    
    // Empty slots for previous month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<span key={`empty-${i}`}></span>);
    }
    
    // Days of current month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      date.setHours(0, 0, 0, 0); // Normalize time
      
      const isPast = date < today;
      const isSelected = selectedDate && date.getTime() === selectedDate.getTime();

      days.push(
        <span
          key={day}
          className={`date-number ${isPast ? 'disabled' : ''} ${isSelected ? 'selected' : ''}`}
          onClick={() => !isPast && setSelectedDate(date)}
        >
          {day}
        </span>
      );
    }
    return days;
  };

  const getStep2Heading = () => {
    if (!selectedService) return "Schedule Your Appointment";
    const parts = selectedService.split('-');
    return parts.length === 2 ? `Schedule ${parts[0].trim()} with ${parts[1].trim()}` : "Schedule Your Appointment";
  };

  return (
    <main className="booking-container">
      {/* Navigation */}
      <nav className="step-navigation">
        <button className={`nav-step ${step === 1 ? 'active' : ''}`} onClick={() => handleStepNavigation(1)}>Select Service</button>
        <button className={`nav-step ${step === 2 ? 'active' : ''}`} onClick={() => handleStepNavigation(2)} disabled={!selectedService}>Pick Date & Time</button>
        <button className={`nav-step ${step === 3 ? 'active' : ''}`} onClick={() => handleStepNavigation(3)} disabled={!(selectedDate && selectedTime && selectedGender)}>Confirm Payment</button>
      </nav>

      {/* STEP 1: Service Selection */}
      <section id="step1" className={`booking-step ${step === 1 ? 'active' : ''}`}>
        <h1>Select Your Service</h1>
        <p className="subtitle">Choose the service and the stylist you prefer.</p>
        <div className="service-selection-grid">
          {SERVICES_DATA.map((service) => (
            <div 
              key={service.id}
              className={`service-card ${selectedService === service.name ? 'selected' : ''}`}
              onClick={() => { setSelectedService(service.name); setSelectedPrice(service.price); }}
            >
              <img src={service.img} alt={service.name} />
              <h3>{service.name}</h3>
              <p className="price">LKR {service.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              <button className="select-btn">Select</button>
            </div>
          ))}
        </div>
        <div className="next-step-controls">
          <button className="confirm-btn" onClick={() => handleStepNavigation(2)} disabled={!selectedService}>
            Next: Pick Date & Time
          </button>
        </div>
      </section>

      {/* STEP 2: Date & Time */}
      <section id="step2" className={`booking-step ${step === 2 ? 'active' : ''}`}>
        <h1 className="heading-with-stylist">{getStep2Heading()}</h1>
        <p className="subtitle">Choose a date and time that works best for you.</p>

        <div className="datetime-grid">
          {/* Calendar */}
          <div className="calendar-panel">
            <div id="calendar-widget">
              <div className="calendar-header">
                <button onClick={() => changeMonth(-1)} className="calendar-arrow"> &lt; </button>
                <h3>{currentCalendarDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase()}</h3>
                <button onClick={() => changeMonth(1)} className="calendar-arrow"> &gt; </button>
              </div>
              <div className="calendar-days">
                <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                {renderCalendarDays()}
              </div>
            </div>
          </div>

          {/* Time & Gender Selection */}
          <div className="selection-panel">
            <div className="time-slot-picker">
              <h3>Select your time</h3>
              <div className="time-slots-grid">
                {TIME_SLOTS.map(slot => (
                  <button
                    key={slot}
                    className={`time-slot-btn ${selectedTime === slot ? 'selected' : ''}`}
                    disabled={slot === "9:00 AM"} // Example disabled slot
                    onClick={() => setSelectedTime(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="gender-picker">
              <h3>For whom is the appointment being made?</h3>
              <div className="gender-options">
                {['Gents', 'Ladies'].map(gender => (
                  <div 
                    key={gender}
                    className={`gender-card ${selectedGender === gender ? 'selected' : ''}`}
                    onClick={() => setSelectedGender(gender)}
                  >
                    <img src={`${gender.toLowerCase()}-icon.png`} alt={gender} />
                    <p>{gender}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="next-step-controls">
          <button className="confirm-btn" onClick={() => handleStepNavigation(3)} disabled={!(selectedDate && selectedTime && selectedGender)}>
            Confirm & Continue
          </button>
        </div>
      </section>

      {/* STEP 3: Payment */}
      <section id="step3" className={`booking-step ${step === 3 ? 'active' : ''}`}>
        <h1>Payment and Billing Information</h1>
        <div className="billing-grid">
          
          {/* Billing Form */}
          <section className="billing-form-section">
            <h2>Billing Information</h2>
            <form id="billing-form">
              <div className="form-group-row">
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" required value={billingInfo.name} onChange={(e) => setBillingInfo({...billingInfo, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" required value={billingInfo.email} onChange={(e) => setBillingInfo({...billingInfo, email: e.target.value})} />
                </div>
              </div>
              <div className="form-group-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" required value={billingInfo.phone} onChange={(e) => setBillingInfo({...billingInfo, phone: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <input type="text" required value={billingInfo.address} onChange={(e) => setBillingInfo({...billingInfo, address: e.target.value})} />
                </div>
              </div>
              <div className="form-group-row">
                <div className="form-group">
                  <label>Postal Code</label>
                  <input type="text" required value={billingInfo.postal} onChange={(e) => setBillingInfo({...billingInfo, postal: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>City</label>
                  <input type="text" required value={billingInfo.city} onChange={(e) => setBillingInfo({...billingInfo, city: e.target.value})} />
                </div>
              </div>
              <div className="terms-check">
                <input type="checkbox" id="terms" checked={isTermsAgreed} onChange={(e) => setIsTermsAgreed(e.target.checked)} />
                <label htmlFor="terms">I agree to the Terms and Conditions & Privacy Policy</label>
              </div>
            </form>
          </section>

          {/* Summary & Pay Button */}
          <section className="appointment-summary-section">
            <h2>Appointment Summary</h2>
            <div className="summary-details">
              <table>
                <tbody>
                  <tr><td>Date :</td><td>{selectedDate ? selectedDate.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }) : 'N/A'}</td></tr>
                  <tr><td>Time :</td><td>{selectedTime || 'N/A'}</td></tr>
                  <tr><td>Services :</td><td>{selectedService || 'N/A'}</td></tr>
                </tbody>
              </table>
              <div className="summary-totals">
                <p>Appointment Fee : <span>1 x LKR {selectedPrice.toFixed(2)}</span></p>
                <p className="grand-total-row">Grand Total : <span>LKR {selectedPrice.toFixed(2)}</span></p>
              </div>
            </div>
            
            <button 
              className="confirm-payment-btn" 
              disabled={!isTermsAgreed || !billingInfo.name || !billingInfo.email}
              onClick={handlePayment}
            >
              Pay Now
            </button>
          </section>
        </div>
      </section>
    </main>
  );
};

export default Services;
