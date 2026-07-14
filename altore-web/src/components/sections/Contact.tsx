import { useState } from 'react';
import { siteData } from '../../data/siteData';

export default function Contact() {
  const [formState, setFormState] = useState({
    status: 'idle', // idle, submitting, success, error
    errors: {} as Record<string, string>
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    // Simple validation
    const errors: Record<string, string> = {};
    if (!data.fullName) errors.fullName = "Name is required";
    if (!data.email) errors.email = "Email is required";
    if (!data.phone) errors.phone = "Phone is required";
    if (!data.consent) errors.consent = "You must consent to being contacted";

    if (Object.keys(errors).length > 0) {
      setFormState({ status: 'error', errors });
      return;
    }

    setFormState({ status: 'submitting', errors: {} });
    
    // Simulate network request
    setTimeout(() => {
      setFormState({ status: 'success', errors: {} });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-20 md:py-[120px] min-h-[800px] flex items-center bg-luxury-black">
      <div className="absolute inset-0 z-0 opacity-50">
        <img 
          src={siteData.assets.contactBackground} 
          alt="Contact background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/90 to-luxury-black/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          <div className="flex flex-col justify-center">
            <p className="text-brand-gold font-medium tracking-[0.2em] text-[13px] md:text-[14px] uppercase mb-4">
              Start Your Project
            </p>
            <h2 className="text-[38px] md:text-[56px] font-heading text-text-on-dark mb-6 leading-[1.1]">
              Ready to Elevate<br/>Your Home?
            </h2>
            <p className="text-[16px] md:text-xl text-muted-on-dark font-light mb-10 md:mb-12 max-w-lg leading-relaxed">
              Tell us what you are planning, and let's begin with a free remodeling consultation.
            </p>
            
            <div className="space-y-6 text-text-on-dark mb-12">
              <a href={siteData.contact.phoneHref} className="block text-3xl font-heading hover:text-brand-gold transition-colors">
                {siteData.contact.phoneDisplay}
              </a>
              <p className="text-muted-on-dark text-[15px] md:text-base max-w-xs leading-relaxed">{siteData.contact.address}</p>
              <a href={siteData.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="block text-brand-gold hover:text-light-gold transition-colors text-[15px] md:text-base uppercase tracking-wider font-medium">
                {siteData.contact.instagramHandle}
              </a>
            </div>
          </div>

          <div className="bg-elevated-surface/80 backdrop-blur-md p-8 md:p-12 border border-brand-gold/10 shadow-2xl rounded-sm w-full max-w-2xl mx-auto">
            {formState.status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-fadeIn">
                <div className="w-20 h-20 rounded-full border-2 border-brand-gold flex items-center justify-center mb-6 bg-luxury-black/50">
                  <svg className="w-10 h-10 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-4xl font-heading text-text-on-dark mb-4">Inquiry Received</h3>
                <p className="text-muted-on-dark font-light max-w-sm mx-auto text-[15px] md:text-base">
                  Thank you for reaching out to Altore Builders. Our team will review your project details and contact you shortly to schedule your consultation.
                </p>
                <button 
                  onClick={() => setFormState({ status: 'idle', errors: {} })}
                  className="mt-10 text-brand-gold uppercase tracking-wider text-[14px] font-semibold hover:text-light-gold transition-colors"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-[13px] font-medium uppercase tracking-wider text-text-on-dark mb-2">Full Name *</label>
                    <input 
                      type="text" 
                      id="fullName" 
                      name="fullName"
                      placeholder="Your Name"
                      className={`w-full bg-luxury-black border ${formState.errors.fullName ? 'border-red-500' : 'border-[rgba(211,161,58,0.28)]'} focus:border-brand-gold text-text-on-dark placeholder-[#858079] px-4 py-3.5 outline-none transition-colors rounded-sm min-h-[52px]`}
                      disabled={formState.status === 'submitting'}
                    />
                    {formState.errors.fullName && <p className="text-red-500 text-[14px] mt-1">{formState.errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-[13px] font-medium uppercase tracking-wider text-text-on-dark mb-2">Phone Number *</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone"
                      placeholder="(555) 123-4567"
                      className={`w-full bg-luxury-black border ${formState.errors.phone ? 'border-red-500' : 'border-[rgba(211,161,58,0.28)]'} focus:border-brand-gold text-text-on-dark placeholder-[#858079] px-4 py-3.5 outline-none transition-colors rounded-sm min-h-[52px]`}
                      disabled={formState.status === 'submitting'}
                    />
                    {formState.errors.phone && <p className="text-red-500 text-[14px] mt-1">{formState.errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-[13px] font-medium uppercase tracking-wider text-text-on-dark mb-2">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    placeholder="you@example.com"
                    className={`w-full bg-luxury-black border ${formState.errors.email ? 'border-red-500' : 'border-[rgba(211,161,58,0.28)]'} focus:border-brand-gold text-text-on-dark placeholder-[#858079] px-4 py-3.5 outline-none transition-colors rounded-sm min-h-[52px]`}
                    disabled={formState.status === 'submitting'}
                  />
                  {formState.errors.email && <p className="text-red-500 text-[14px] mt-1">{formState.errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="location" className="block text-[13px] font-medium uppercase tracking-wider text-text-on-dark mb-2">Project Location (Zip or City)</label>
                  <input 
                    type="text" 
                    id="location" 
                    name="location"
                    placeholder="Houston, TX"
                    className="w-full bg-luxury-black border border-[rgba(211,161,58,0.28)] focus:border-brand-gold text-text-on-dark placeholder-[#858079] px-4 py-3.5 outline-none transition-colors rounded-sm min-h-[52px]"
                    disabled={formState.status === 'submitting'}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="projectType" className="block text-[13px] font-medium uppercase tracking-wider text-text-on-dark mb-2">Project Type</label>
                    <div className="relative">
                      <select 
                        id="projectType" 
                        name="projectType"
                        className="w-full bg-luxury-black border border-[rgba(211,161,58,0.28)] focus:border-brand-gold text-text-on-dark placeholder-[#858079] px-4 py-3.5 outline-none appearance-none transition-colors rounded-sm min-h-[52px]"
                        disabled={formState.status === 'submitting'}
                      >
                        <option value="" className="text-[#858079]">Select an option...</option>
                        <option value="kitchen">Kitchen Remodeling</option>
                        <option value="bathroom">Bathroom Remodeling</option>
                        <option value="whole-home">Whole-Home Remodeling</option>
                        <option value="tub-conversion">Tub Conversion</option>
                        <option value="chimney">Chimney Restoration</option>
                        <option value="design">Custom 3D Design</option>
                        <option value="other">Other</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-brand-gold">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-[13px] font-medium uppercase tracking-wider text-text-on-dark mb-2">Estimated Budget</label>
                    <div className="relative">
                      <select 
                        id="budget" 
                        name="budget"
                        className="w-full bg-luxury-black border border-[rgba(211,161,58,0.28)] focus:border-brand-gold text-text-on-dark placeholder-[#858079] px-4 py-3.5 outline-none appearance-none transition-colors rounded-sm min-h-[52px]"
                        disabled={formState.status === 'submitting'}
                      >
                        <option value="" className="text-[#858079]">Select an option...</option>
                        <option value="under-25k">Under $25,000</option>
                        <option value="25k-50k">$25,000 - $50,000</option>
                        <option value="50k-100k">$50,000 - $100,000</option>
                        <option value="100k-250k">$100,000 - $250,000</option>
                        <option value="over-250k">Over $250,000</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-brand-gold">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="startTime" className="block text-[13px] font-medium uppercase tracking-wider text-text-on-dark mb-2">Desired Start Time</label>
                  <div className="relative">
                    <select 
                      id="startTime" 
                      name="startTime"
                      className="w-full bg-luxury-black border border-[rgba(211,161,58,0.28)] focus:border-brand-gold text-text-on-dark placeholder-[#858079] px-4 py-3.5 outline-none appearance-none transition-colors rounded-sm min-h-[52px]"
                      disabled={formState.status === 'submitting'}
                    >
                      <option value="" className="text-[#858079]">Select an option...</option>
                      <option value="immediate">Immediately</option>
                      <option value="1-3-months">1-3 Months</option>
                      <option value="3-6-months">3-6 Months</option>
                      <option value="6-plus-months">6+ Months</option>
                      <option value="flexible">Flexible</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-brand-gold">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="details" className="block text-[13px] font-medium uppercase tracking-wider text-text-on-dark mb-2">Project Details</label>
                  <textarea 
                    id="details" 
                    name="details"
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full bg-luxury-black border border-[rgba(211,161,58,0.28)] focus:border-brand-gold text-text-on-dark placeholder-[#858079] px-4 py-3.5 outline-none transition-colors resize-none rounded-sm min-h-[120px]"
                    disabled={formState.status === 'submitting'}
                  ></textarea>
                </div>

                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input 
                      id="consent" 
                      name="consent" 
                      type="checkbox" 
                      className={`w-5 h-5 rounded-sm bg-luxury-black border ${formState.errors.consent ? 'border-red-500' : 'border-[rgba(211,161,58,0.28)]'} accent-brand-gold cursor-pointer`}
                      disabled={formState.status === 'submitting'}
                    />
                  </div>
                  <div className="ml-4 text-[15px] mt-0.5">
                    <label htmlFor="consent" className="text-muted-on-dark font-light cursor-pointer text-[15px]">
                      I agree to be contacted by Altore Builders regarding my project inquiry.
                    </label>
                    {formState.errors.consent && <p className="text-red-500 text-[14px] mt-2">{formState.errors.consent}</p>}
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={formState.status === 'submitting'}
                  className="w-full bg-brand-gold text-luxury-black hover:bg-light-gold transition-colors py-5 font-semibold uppercase tracking-wider text-[15px] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center rounded-sm shadow-md"
                >
                  {formState.status === 'submitting' ? (
                    <span className="flex items-center gap-3">
                      <svg className="animate-spin h-5 w-5 text-luxury-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending Inquiry...
                    </span>
                  ) : 'Request My Free Consultation'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
