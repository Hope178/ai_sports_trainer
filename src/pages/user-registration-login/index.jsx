import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import AuthHeader from './components/AuthHeader';
import AuthTabs from './components/AuthTabs';
import SocialLoginButtons from './components/SocialLoginButtons';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ForgotPasswordModal from './components/ForgotPasswordModal';
import Image from '../../components/AppImage';

const UserRegistrationLogin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');
  const [isLoading, setIsLoading] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);

  const handleLogin = async (formData) => {
    setIsLoading(true);
    
    try {
      // Mock authentication - check demo credentials
      if (formData?.email === 'admin@example.com' && formData?.password === 'password123') {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Store user session (mock)
        localStorage.setItem('userSession', JSON.stringify({
          email: formData?.email,
          name: 'John Athlete',
          loginTime: new Date()?.toISOString()
        }));
        
        navigate('/dashboard-training-overview');
      } else {
        throw new Error('Invalid credentials. Use admin@example.com / password123');
      }
    } catch (error) {
      alert(error?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (formData) => {
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock successful registration
      localStorage.setItem('userSession', JSON.stringify({
        email: formData?.email,
        name: 'New Athlete',
        sportInterests: formData?.sportInterests,
        skillLevel: formData?.skillLevel,
        registrationTime: new Date()?.toISOString()
      }));
      
      alert('Account created successfully! Welcome to AI Sports Trainer.');
      navigate('/dashboard-training-overview');
    } catch (error) {
      alert('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    setIsLoading(true);
    
    try {
      // Simulate social login delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful social login
      localStorage.setItem('userSession', JSON.stringify({
        email: `user@${provider}.com`,
        name: `${provider?.charAt(0)?.toUpperCase() + provider?.slice(1)} User`,
        provider: provider,
        loginTime: new Date()?.toISOString()
      }));
      
      navigate('/dashboard-training-overview');
    } catch (error) {
      alert(`${provider} login failed. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (email) => {
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful password reset request
      console.log('Password reset sent to:', email);
    } catch (error) {
      alert('Failed to send reset email. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Sign In | AI Sports Trainer</title>
        <meta name="description" content="Sign in to AI Sports Trainer to access personalized athletic training, video analysis, and AI-powered coaching tools." />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        
        <div className="relative min-h-screen flex">
          {/* Left Side - Form */}
          <div className="flex-1 flex items-center justify-center p-4 lg:p-8">
            <div className="w-full max-w-md">
              <AuthHeader />
              
              <div className="bg-card border border-border rounded-2xl shadow-elevated p-6 lg:p-8">
                <AuthTabs 
                  activeTab={activeTab}
                  onTabChange={setActiveTab}
                  isLoading={isLoading}
                />
                
                <SocialLoginButtons 
                  onSocialLogin={handleSocialLogin}
                  isLoading={isLoading}
                />
                
                {activeTab === 'login' ? (
                  <LoginForm
                    onSubmit={handleLogin}
                    isLoading={isLoading}
                    onForgotPassword={() => setIsForgotPasswordOpen(true)}
                  />
                ) : (
                  <RegisterForm
                    onSubmit={handleRegister}
                    isLoading={isLoading}
                  />
                )}
              </div>
              
              <div className="text-center mt-6 text-sm text-muted-foreground">
                {activeTab === 'login' ? (
                  <p>
                    Don't have an account?{' '}
                    <button
                      onClick={() => setActiveTab('register')}
                      className="text-primary hover:text-primary/80 font-medium transition-smooth focus-ring rounded px-1"
                      disabled={isLoading}
                    >
                      Sign up for free
                    </button>
                  </p>
                ) : (
                  <p>
                    Already have an account?{' '}
                    <button
                      onClick={() => setActiveTab('login')}
                      className="text-primary hover:text-primary/80 font-medium transition-smooth focus-ring rounded px-1"
                      disabled={isLoading}
                    >
                      Sign in
                    </button>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Hero Image (Desktop Only) */}
          <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center lg:p-8">
            <div className="max-w-lg">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
                <Image
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Athletes training with AI technology"
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
              </div>
              
              <div className="mt-8 space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    Transform Your Training
                  </h2>
                  <p className="text-muted-foreground">
                    Join thousands of athletes using AI-powered analysis to perfect their technique and accelerate their progress.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-center space-x-3 p-4 bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <span className="text-primary font-bold text-lg">AI</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">Smart Analysis</h3>
                      <p className="text-sm text-muted-foreground">Get instant feedback on your technique</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg">
                    <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                      <span className="text-success font-bold text-lg">📈</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">Track Progress</h3>
                      <p className="text-sm text-muted-foreground">Monitor improvement over time</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <span className="text-accent font-bold text-lg">🎯</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">Personalized</h3>
                      <p className="text-sm text-muted-foreground">Custom training plans for your goals</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ForgotPasswordModal
          isOpen={isForgotPasswordOpen}
          onClose={() => setIsForgotPasswordOpen(false)}
          onSubmit={handleForgotPassword}
          isLoading={isLoading}
        />
      </div>
    </>
  );
};

export default UserRegistrationLogin;