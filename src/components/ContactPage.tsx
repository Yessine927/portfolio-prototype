import { useState } from 'react';
import { motion } from 'motion/react';
import emailjs from '@emailjs/browser';
import { Phone, Mail, MapPin, Facebook, Linkedin, Github } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export function ContactPage() {
  const { isDark } = useTheme();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    description: '',
  });

  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    try {
      await emailjs.send(
        'service_jt8ina9',
        'template_5q6xzlk',
        {
          from_name: `${formData.firstName} ${formData.lastName}`,
          from_email: formData.email,
          message: formData.description,
          reply_to: formData.email,
        },
        'r5g7ESsypQFXRjof_'
      );

      alert(t.contact.info.success);
      setFormData({ firstName: '', lastName: '', email: '', description: '' });
    } catch (error) {
      console.error('Failed to send email:', error);
      alert('Failed to send message. Please try again later.');
    } finally {
      setIsSending(false);
    }
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribeEmail) {
      try {
        console.log('Attempting to send email to:', subscribeEmail);

        // PDF Download Link - Update this with your hosted PDF URL
        const pdfDownloadLink = 'https://drive.google.com/your-pdf-link'; // Change this to your actual PDF link

        // Send email via EmailJS
        const response = await emailjs.send(
          'service_jt8ina9', // Service ID
          'template_jw9xtt1', // Template ID
          {
            to_email: subscribeEmail,
            reply_to: subscribeEmail,
            user_email: subscribeEmail,
            to_name: subscribeEmail.split('@')[0],
            pdf_link: pdfDownloadLink,
            download_url: pdfDownloadLink,
            file_content: `Click here to download your newsletter: ${pdfDownloadLink}`,
            from_name: 'Guedri Samar',
            message: `Thank you for subscribing! Download your portfolio newsletter here: ${pdfDownloadLink}`
          },
          'r5g7ESsypQFXRjof_' // Public Key
        );

        console.log('Newsletter email sent successfully:', response);
        setIsSubscribed(true);

        // Reset after 3 seconds
        setTimeout(() => {
          setIsSubscribed(false);
          setSubscribeEmail('');
        }, 3000);
      } catch (error: any) {
        console.error('Failed to send newsletter email:', error);
        console.error('Error details:', {
          message: error.message,
          text: error.text,
          status: error.status
        });
        alert(`Failed to subscribe: ${error.text || error.message || 'Unknown error'}. Please check console for details.`);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen px-6 py-20 relative overflow-hidden">
      {/* Background decorative orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-40 left-20 w-[350px] h-[350px] rounded-full opacity-15 blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle, #8896AB 0%, transparent 70%)'
              : 'radial-gradient(circle, #e07856 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-40 right-20 w-[300px] h-[300px] rounded-full opacity-15 blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle, #6B7A99 0%, transparent 70%)'
              : 'radial-gradient(circle, #7b9eb8 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
          style={{
            fontSize: '2.5rem',
            background: isDark
              ? 'linear-gradient(135deg, #8896AB 0%, #A0AEC0 100%)'
              : 'linear-gradient(135deg, #e07856 0%, #a78295 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {t.contact.title}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Panel - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl p-8 backdrop-blur-md"
            style={{
              background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)',
              boxShadow: isDark
                ? '0 8px 30px rgba(0, 0, 0, 0.3)'
                : '0 8px 30px rgba(224, 120, 86, 0.2)',
            }}
          >
            <h3 className={`mb-6 ${isDark ? 'text-white/90' : 'text-[#5a3a4d]'}`}>
              {t.contact.send}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}>
                    {t.contact.firstName}
                  </Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder={t.contact.placeholders.firstName}
                    required
                    className={`rounded-xl backdrop-blur-sm ${isDark ? 'text-white placeholder:text-white/50 border-white/10' : 'text-gray-900'}`}
                    style={{
                      background: isDark ? 'rgba(45, 48, 71, 0.8)' : 'rgba(255, 255, 255, 0.7)',
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}>
                    {t.contact.lastName}
                  </Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder={t.contact.placeholders.lastName}
                    required
                    className={`rounded-xl backdrop-blur-sm ${isDark ? 'text-white placeholder:text-white/50 border-white/10' : 'text-gray-900'}`}
                    style={{
                      background: isDark ? 'rgba(45, 48, 71, 0.8)' : 'rgba(255, 255, 255, 0.7)',
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}>
                  {t.contact.email}
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.contact.placeholders.email}
                  required
                  className={`rounded-xl backdrop-blur-sm ${isDark ? 'text-white placeholder:text-white/50 border-white/10' : 'text-gray-900'}`}
                  style={{
                    background: isDark ? 'rgba(45, 48, 71, 0.8)' : 'rgba(255, 255, 255, 0.7)',
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}>
                  {t.contact.message}
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder={t.contact.placeholders.message}
                  rows={6}
                  required
                  className={`rounded-xl resize-none backdrop-blur-sm ${isDark ? 'text-white placeholder:text-white/50 border-white/10' : 'text-gray-900'}`}
                  style={{
                    background: isDark ? 'rgba(45, 48, 71, 0.8)' : 'rgba(255, 255, 255, 0.7)',
                  }}
                />
              </div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="submit"
                  disabled={isSending}
                  className="w-full rounded-xl text-white"
                  style={{
                    background: isDark
                      ? 'linear-gradient(135deg, #8896AB, #6B7A99)'
                      : 'linear-gradient(135deg, #e07856, #a78295)',
                    boxShadow: isDark
                      ? '0 4px 15px rgba(136, 150, 171, 0.3)'
                      : '0 4px 15px rgba(224, 120, 86, 0.3)',
                  }}
                >
                  {isSending ? 'Sending...' : t.contact.send}
                </Button>
              </motion.div>
            </form>
          </motion.div>

          {/* Right Panel - Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-3xl p-8 backdrop-blur-md"
            style={{
              background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)',
              boxShadow: isDark
                ? '0 8px 30px rgba(0, 0, 0, 0.3)'
                : '0 8px 30px rgba(224, 120, 86, 0.2)',
            }}
          >
            <h3 className={`mb-6 ${isDark ? 'text-white/90' : 'text-[#5a3a4d]'}`}>
              {t.contact.info.title}
            </h3>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: isDark
                      ? 'linear-gradient(135deg, rgba(136, 150, 171, 0.2), rgba(107, 122, 153, 0.2))'
                      : 'linear-gradient(135deg, rgba(224, 120, 86, 0.2), rgba(167, 130, 149, 0.2))',
                  }}
                >
                  <Phone size={20} style={{ color: isDark ? '#8896AB' : '#e07856' }} />
                </div>
                <div>
                  <p className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}>{t.contact.info.phone}</p>
                  <p className={isDark ? 'text-white/70' : 'text-[#5a3a4d]/70'}>(+216) 21 586 051</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: isDark
                      ? 'linear-gradient(135deg, rgba(107, 122, 153, 0.2), rgba(136, 150, 171, 0.2))'
                      : 'linear-gradient(135deg, rgba(167, 130, 149, 0.2), rgba(123, 158, 184, 0.2))',
                  }}
                >
                  <Mail size={20} style={{ color: isDark ? '#A0AEC0' : '#a78295' }} />
                </div>
                <div>
                  <p className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}>{t.contact.info.emailLabel}</p>
                  <p className={isDark ? 'text-white/70' : 'text-[#5a3a4d]/70'}>samarguedri2004@gmail.com</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: isDark
                      ? 'linear-gradient(135deg, rgba(136, 150, 171, 0.2), rgba(107, 122, 153, 0.2))'
                      : 'linear-gradient(135deg, rgba(123, 158, 184, 0.2), rgba(224, 120, 86, 0.2))',
                  }}
                >
                  <MapPin size={20} style={{ color: isDark ? '#8896AB' : '#7b9eb8' }} />
                </div>
                <div>
                  <p className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}>{t.contact.info.address}</p>
                  <p className={isDark ? 'text-white/70' : 'text-[#5a3a4d]/70'}>Sousse, Tunisie</p>
                </div>
              </div>

              {/* Social Links */}
              <div
                className="pt-6"
                style={{
                  borderTop: isDark
                    ? '1px solid rgba(136, 150, 171, 0.2)'
                    : '1px solid rgba(224, 120, 86, 0.2)',
                }}
              >
                <p className={`mb-4 ${isDark ? 'text-white/90' : 'text-[#5a3a4d]'}`}>
                  {t.contact.info.connect}
                </p>
                <div className="flex gap-4">
                  <motion.a
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-all"
                    style={{
                      background: isDark
                        ? 'linear-gradient(135deg, rgba(136, 150, 171, 0.2), rgba(107, 122, 153, 0.2))'
                        : 'linear-gradient(135deg, rgba(224, 120, 86, 0.2), rgba(167, 130, 149, 0.2))',
                    }}
                  >
                    <Facebook size={20} style={{ color: isDark ? '#8896AB' : '#e07856' }} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-all"
                    style={{
                      background: isDark
                        ? 'linear-gradient(135deg, rgba(107, 122, 153, 0.2), rgba(136, 150, 171, 0.2))'
                        : 'linear-gradient(135deg, rgba(167, 130, 149, 0.2), rgba(123, 158, 184, 0.2))',
                    }}
                  >
                    <Linkedin size={20} style={{ color: isDark ? '#A0AEC0' : '#a78295' }} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-all"
                    style={{
                      background: isDark
                        ? 'linear-gradient(135deg, rgba(136, 150, 171, 0.2), rgba(107, 122, 153, 0.2))'
                        : 'linear-gradient(135deg, rgba(123, 158, 184, 0.2), rgba(224, 120, 86, 0.2))',
                    }}
                  >
                    <Github size={20} style={{ color: isDark ? '#8896AB' : '#7b9eb8' }} />
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Newsletter Subscription Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 rounded-3xl p-8 md:p-10 backdrop-blur-md relative overflow-hidden"
          style={{
            background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)',
            boxShadow: isDark
              ? '0 8px 30px rgba(0, 0, 0, 0.3)'
              : '0 8px 30px rgba(224, 120, 86, 0.2)',
          }}
        >
          {/* Decorative gradient */}
          <div
            className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20"
            style={{
              background: isDark
                ? 'radial-gradient(circle, #8896AB 0%, transparent 70%)'
                : 'radial-gradient(circle, #e07856 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mb-4"
            >
              <Mail
                size={48}
                className="mx-auto mb-4"
                style={{ color: isDark ? '#A0AEC0' : '#e07856' }}
              />
            </motion.div>

            <h3
              className="text-2xl font-bold mb-3"
              style={{
                background: isDark
                  ? 'linear-gradient(135deg, #8896AB 0%, #A0AEC0 100%)'
                  : 'linear-gradient(135deg, #e07856 0%, #a78295 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {t.contact.newsletter.title}
            </h3>

            <p
              className="mb-6 text-sm md:text-base"
              style={{ color: isDark ? 'rgba(255, 255, 255, 0.7)' : 'rgba(90, 58, 77, 0.8)' }}
            >
              {t.contact.newsletter.description}
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                value={subscribeEmail}
                onChange={(e) => setSubscribeEmail(e.target.value)}
                placeholder={t.contact.newsletter.placeholder}
                required
                disabled={isSubscribed}
                className={`flex-1 rounded-xl backdrop-blur-sm ${isDark ? 'text-white placeholder:text-white/50 border-white/10' : 'text-gray-900'
                  }`}
                style={{
                  background: isDark ? 'rgba(45, 48, 71, 0.8)' : 'rgba(255, 255, 255, 0.7)',
                }}
              />

              <motion.div whileHover={{ scale: isSubscribed ? 1 : 1.02 }} whileTap={{ scale: isSubscribed ? 1 : 0.98 }}>
                <Button
                  type="submit"
                  disabled={isSubscribed}
                  className="w-full md:w-auto rounded-xl text-white px-8"
                  style={{
                    background: isSubscribed
                      ? isDark
                        ? 'linear-gradient(135deg, #4CAF50, #45a049)'
                        : 'linear-gradient(135deg, #4CAF50, #45a049)'
                      : isDark
                        ? 'linear-gradient(135deg, #8896AB, #6B7A99)'
                        : 'linear-gradient(135deg, #e07856, #a78295)',
                    boxShadow: isSubscribed
                      ? '0 4px 15px rgba(76, 175, 80, 0.3)'
                      : isDark
                        ? '0 4px 15px rgba(136, 150, 171, 0.3)'
                        : '0 4px 15px rgba(224, 120, 86, 0.3)',
                  }}
                >
                  {isSubscribed ? t.contact.newsletter.subscribed : t.contact.newsletter.subscribe}
                </Button>
              </motion.div>
            </form>

            {isSubscribed && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-sm"
                style={{ color: isDark ? '#A0AEC0' : '#4CAF50' }}
              >
                {t.contact.info.subscribeSuccess}
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
