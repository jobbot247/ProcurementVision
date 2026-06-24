import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import { site } from "../data/site";

const cards = [
  { title: "Phone", value: site.phone, icon: Phone },
  { title: "Email", value: site.email, icon: Mail },
  { title: "Address", value: site.address, icon: MapPin },
];

export default function ContactPage() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      subject: e.target.subject.value,
      phone: e.target.phone.value,
      message: e.target.message.value,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("Success! Your message was sent.");
        e.target.reset();
      } else {
        setStatus("Error sending message. Please try again.");
      }
    } catch (error) {
      setStatus("Error connecting to server.");
    }
  };

  return (
    <div>
      <PageHero title="Contacts" crumb="Contacts" />

      <section className="mx-auto max-w-[1180px] px-4 py-12 sm:py-16 lg:px-8">
        <h2 className="text-[32px] font-light text-cyan-500 sm:text-[38px]">Contact</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-[0_32px_0_32px] bg-cyan-500 px-6 py-9 text-center text-white sm:rounded-[0_48px_0_48px] sm:px-8 sm:py-12">
                <Icon size={40} strokeWidth={1.8} className="mx-auto text-white/90" />
                <h3 className="mt-5 text-[22px] font-light sm:mt-6 sm:text-[24px]">{item.title}</h3>
                <p className="mt-4 text-[15px] leading-7 text-white/95 sm:mt-5 sm:text-[16px] sm:leading-8">{item.value}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_480px]">
          <div>
            <h2 className="text-[32px] font-light text-cyan-500 sm:text-[38px]">Enquiries</h2>

            <form className="mt-10 space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required name="name" className="h-[56px] w-full border border-[#e6e6e6] bg-white px-5 text-[15px] text-slate-700 outline-none" placeholder="Name" />
                <input required name="email" type="email" className="h-[56px] w-full border border-[#e6e6e6] bg-white px-5 text-[15px] text-slate-700 outline-none" placeholder="Email" />
                <input required name="subject" className="h-[56px] w-full border border-[#e6e6e6] bg-white px-5 text-[15px] text-slate-700 outline-none" placeholder="Subject" />
                <input required name="phone" className="h-[56px] w-full border border-[#e6e6e6] bg-white px-5 text-[15px] text-slate-700 outline-none" placeholder="Phone Number" />
              </div>

              <textarea required name="message" className="min-h-[150px] w-full border border-[#e6e6e6] bg-white px-5 py-4 text-[15px] text-slate-700 outline-none" placeholder="Enter Your message" />

              <button type="submit" className="h-[56px] w-full bg-cyan-500 px-5 text-[18px] font-normal text-white transition hover:bg-cyan-600">
                Submit
              </button>
              {status && <p className="mt-4 text-sm font-medium text-cyan-600">{status}</p>}
            </form>
          </div>

          <div className="overflow-hidden bg-white">
            <iframe
              title="Procurement Vision location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.7282823659243!2d150.9168903767448!3d-33.99944647317377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12ea662828695d%3A0xc317424683516086!2s18%20Talbot%20Pl%2C%20Ingleburn%20NSW%202565!5e0!3m2!1sen!2sau!4v1715424560000!5m2!1sen!2sau"
              className="h-[360px] w-full border-0 sm:h-[520px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
