import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const RegistrationForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    feedback: []
  });

  const validatePasswordStrength = (password) => {
    const feedback = [];
    let score = 0;

    if (password?.length >= 8) {
      score += 1;
      feedback?.push('Minimum 8 characters');
    } else {
      feedback?.push('At least 8 characters required');
    }

    if (/[A-Z]/?.test(password)) {
      score += 1;
      feedback?.push('Contains uppercase letter');
    } else {
      feedback?.push('Add uppercase letter');
    }

    if (/[a-z]/?.test(password)) {
      score += 1;
      feedback?.push('Contains lowercase letter');
    } else {
      feedback?.push('Add lowercase letter');
    }

    if (/[0-9]/?.test(password)) {
      score += 1;
      feedback?.push('Contains number');
    } else {
      feedback?.push('Add number');
    }

    if (/[^A-Za-z0-9]/?.test(password)) {
      score += 1;
      feedback?.push('Contains special character');
    } else {
      feedback?.push('Add special character (!@#$%^&*)');
    }

    return { score, feedback };
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    const inputValue = type === 'checkbox' ? checked : value;

    setFormData(prev => ({
      ...prev,
      [name]: inputValue
    }));

    if (name === 'password') {
      const strength = validatePasswordStrength(value);
      setPasswordStrength(strength);
    }

    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.displayName?.trim()) {
      newErrors.displayName = 'Display name is required';
    } else if (formData?.displayName?.trim()?.length < 3) {
      newErrors.displayName = 'Display name must be at least 3 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (passwordStrength?.score < 3) {
      newErrors.password = 'Password is too weak. Please follow the requirements below';
    }

    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData?.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the Terms of Service and Privacy Policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      const mockExistingEmails = ['test@example.com', 'user@streamflow.com'];
      if (mockExistingEmails?.includes(formData?.email?.toLowerCase())) {
        setErrors({
          email: 'This email address is already registered. Please use a different email or login to your existing account.'
        });
        setIsLoading(false);
        return;
      }

      const authToken = `mock_token_${Date.now()}`;
      const userSession = {
        userId: `user_${Date.now()}`,
        email: formData?.email,
        displayName: formData?.displayName,
        createdAt: Date.now(),
        expiresAt: Date.now() + (7 * 24 * 60 * 60 * 1000)
      };

      localStorage.setItem('authToken', authToken);
      localStorage.setItem('userSession', JSON.stringify(userSession));

      navigate('/library');
    } catch (error) {
      setErrors({
        submit: 'Unable to create account. Please check your internet connection and try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength?.score <= 2) return 'bg-error';
    if (passwordStrength?.score === 3) return 'bg-warning';
    return 'bg-success';
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength?.score <= 2) return 'Weak';
    if (passwordStrength?.score === 3) return 'Medium';
    return 'Strong';
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4 md:space-y-5 lg:space-y-6">
      <Input
        label="Display Name"
        type="text"
        name="displayName"
        placeholder="Enter your display name"
        value={formData?.displayName}
        onChange={handleInputChange}
        error={errors?.displayName}
        required
        disabled={isLoading}
      />
      <Input
        label="Email Address"
        type="email"
        name="email"
        placeholder="Enter your email address"
        value={formData?.email}
        onChange={handleInputChange}
        error={errors?.email}
        required
        disabled={isLoading}
      />
      <div className="space-y-2">
        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Create a strong password"
            value={formData?.password}
            onChange={handleInputChange}
            error={errors?.password}
            required
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-smooth"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={20} />
          </button>
        </div>

        {formData?.password && (
          <div className="space-y-2 p-3 md:p-4 bg-muted/30 rounded-lg border border-border">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs md:text-sm text-muted-foreground">Password Strength:</span>
              <span className={`text-xs md:text-sm font-medium ${
                passwordStrength?.score <= 2 ? 'text-error' : 
                passwordStrength?.score === 3 ? 'text-warning' : 'text-success'
              }`}>
                {getPasswordStrengthText()}
              </span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                style={{ width: `${(passwordStrength?.score / 5) * 100}%` }}
              />
            </div>
            <ul className="space-y-1 mt-2">
              {passwordStrength?.feedback?.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-xs md:text-sm">
                  <Icon
                    name={passwordStrength?.score > index ? 'CheckCircle2' : 'Circle'}
                    size={16}
                    className={`flex-shrink-0 mt-0.5 ${
                      passwordStrength?.score > index ? 'text-success' : 'text-muted-foreground'
                    }`}
                  />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="relative">
        <Input
          label="Confirm Password"
          type={showConfirmPassword ? 'text' : 'password'}
          name="confirmPassword"
          placeholder="Re-enter your password"
          value={formData?.confirmPassword}
          onChange={handleInputChange}
          error={errors?.confirmPassword}
          required
          disabled={isLoading}
        />
        <button
          type="button"
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-smooth"
          aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
        >
          <Icon name={showConfirmPassword ? 'EyeOff' : 'Eye'} size={20} />
        </button>
      </div>
      <div className="space-y-2">
        <Checkbox
          label={
            <span className="text-sm md:text-base text-foreground">
              I agree to the{' '}
              <a href="#" className="text-primary hover:underline">
                Terms of Service
              </a>
              {' '}and{' '}
              <a href="#" className="text-primary hover:underline">
                Privacy Policy
              </a>
            </span>
          }
          checked={formData?.agreeToTerms}
          onChange={handleInputChange}
          name="agreeToTerms"
          disabled={isLoading}
        />
        {errors?.agreeToTerms && (
          <p className="text-xs md:text-sm text-error flex items-start gap-1">
            <Icon name="AlertCircle" size={16} className="flex-shrink-0 mt-0.5" />
            {errors?.agreeToTerms}
          </p>
        )}
      </div>
      {errors?.submit && (
        <div className="p-3 md:p-4 bg-error/10 border border-error/20 rounded-lg">
          <p className="text-xs md:text-sm text-error flex items-start gap-2">
            <Icon name="AlertTriangle" size={20} className="flex-shrink-0 mt-0.5" />
            {errors?.submit}
          </p>
        </div>
      )}
      <Button
        type="submit"
        variant="default"
        size="lg"
        fullWidth
        loading={isLoading}
        disabled={isLoading}
        iconName="UserPlus"
        iconPosition="left"
      >
        {isLoading ? 'Creating Account...' : 'Create Account'}
      </Button>
    </form>
  );
};

export default RegistrationForm;