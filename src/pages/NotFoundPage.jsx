import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Home, FolderOpen, Mail, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const quickLinks = [
  { to: '/about', label: 'About', icon: User },
  { to: '/projects', label: 'Projects', icon: FolderOpen },
  { to: '/contact', label: 'Contact', icon: Mail },
];

const NotFoundPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <Helmet>
        <title>Page Not Found - Elandry Firgiawan</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />

        <main className="flex-1 flex items-center justify-center pt-24 md:pt-32 pb-16 md:pb-20">
          <div className="max-w-2xl mx-auto px-4 md:px-6 lg:px-8 text-center">
            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="gradient-text font-bold leading-none select-none text-[6rem] md:text-[9rem]"
              style={{ letterSpacing: '-0.04em' }}
              aria-hidden="true"
            >
              404
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <h1
                className="text-2xl md:text-3xl lg:text-4xl font-bold mt-4 mb-4 text-foreground"
                style={{ letterSpacing: '-0.02em' }}
              >
                Page not found
              </h1>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-2">
                Sorry, the page you're looking for doesn't exist or has been moved.
              </p>
              <p className="text-sm text-muted-foreground mb-8 break-all">
                <code className="px-2 py-1 rounded-md bg-muted text-foreground">
                  {location.pathname}
                </code>
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
                <Button asChild size="lg" className="min-h-[44px] w-full sm:w-auto">
                  <Link to="/">
                    <Home className="mr-2 h-4 w-4" />
                    Back to home
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleBack}
                  className="min-h-[44px] w-full sm:w-auto"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Go back
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="border-t border-border pt-8"
            >
              <p className="text-sm text-muted-foreground mb-4">
                Or try one of these pages instead:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {quickLinks.map(({ to, label, icon: Icon }) => (
                  <Link
                    key={to}
                    to={to}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card text-sm text-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default NotFoundPage;
