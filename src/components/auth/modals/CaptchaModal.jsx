// Add 'use client' directive for Next.js App Router
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useModal } from '../../../contexts/ModalContext';
import { Modal } from '../../ui';
import AuthHeader from '../AuthHeader';

const CaptchaModal = () => {
  const containerRef = useRef(null);
  const widgetId = useRef(null);
  const [status, setStatus] = useState('idle');
  const [errorDetails, setErrorDetails] = useState('');
  const [isClient, setIsClient] = useState(false);
  const [isAuthPage, setIsAuthPage] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);
  const isInitializing = useRef(false);
  const hasVerified = useRef(false);
  
  const { isModalOpen, closeModal, modalData } = useModal();
  const { onSuccess, action = 'default' } = modalData || {};

  // Client-side checks for SSR compatibility
  useEffect(() => {
    setIsClient(true);
    setIsAuthPage(window.location.pathname === '/auth');
  }, []);

  useEffect(() => {
    if (isClient) {
      setShouldShow(isModalOpen('captcha') || (isAuthPage && window.location.search.includes('view=captcha')));
    }
  }, [isClient, isAuthPage, isModalOpen]);

  // ALWAYS call hooks unconditionally, even if component returns null
  useEffect(() => {
    if (shouldShow) {
      console.log('🔍 DEBUG: CAPTCHA modal opened');
      setStatus('idle');
      hasVerified.current = false;
      
      const timer = setTimeout(() => {
        setStatus('loading');
      }, 100);

      return () => {
        console.log('🔍 DEBUG: CAPTCHA modal unmounting');
        clearTimeout(timer);
        cleanupWidget();
        setStatus('idle');
      };
    }
  }, [shouldShow]);

  useEffect(() => {
    if (status === 'loading' && shouldShow) {
      initializeCaptcha();
    }
  }, [status, shouldShow]);

  const CAPTCHA_SITE_KEY = '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

  const cleanupWidget = () => {
    console.log('🔍 DEBUG: Cleaning up CAPTCHA widget');
    if (widgetId.current !== null) {
      try {
        if (window.grecaptcha && window.grecaptcha.reset) {
          window.grecaptcha.reset(widgetId.current);
        }
      } catch (e) {
        console.warn('Reset failed:', e);
      }
      widgetId.current = null;
    }
    
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }
  };

  const loadCaptchaScript = () => {
    return new Promise((resolve, reject) => {
      if (window.grecaptcha && window.grecaptcha.render) {
        resolve();
        return;
      }

      const existingScript = document.querySelector('script[src*="recaptcha/api.js"]');
      if (existingScript) {
        let checks = 0;
        const interval = setInterval(() => {
          checks++;
          if (window.grecaptcha && window.grecaptcha.render) {
            clearInterval(interval);
            resolve();
          } else if (checks > 50) {
            clearInterval(interval);
            reject(new Error('Script timeout'));
          }
        }, 200);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
      script.async = true;
      script.defer = true;

      let resolved = false;
      script.onload = () => {
        if (!resolved) {
          resolved = true;
          setTimeout(() => {
            if (window.grecaptcha && window.grecaptcha.render) {
              resolve();
            } else {
              reject(new Error('grecaptcha not initialized'));
            }
          }, 500);
        }
      };

      script.onerror = () => reject(new Error('Failed to load script'));

      setTimeout(() => {
        if (!resolved) reject(new Error('Load timeout'));
      }, 15000);

      document.head.appendChild(script);
    });
  };

  const renderCaptcha = () => {
    return new Promise((resolve, reject) => {
      try {
        if (!containerRef.current) {
          reject(new Error('Container ref is null'));
          return;
        }

        if (!window.grecaptcha || typeof window.grecaptcha.render !== 'function') {
          reject(new Error('grecaptcha.render not available'));
          return;
        }

        containerRef.current.innerHTML = '';
        
        const wrapper = document.createElement('div');
        wrapper.id = `recaptcha-${Date.now()}`;
        containerRef.current.appendChild(wrapper);

        const theme = document.body.getAttribute('data-theme') || 'dark';
        
        const id = window.grecaptcha.render(wrapper, {
          'sitekey': CAPTCHA_SITE_KEY,
          'theme': theme === 'light' ? 'light' : 'dark',
          'callback': (token) => {
            console.log('🔍 DEBUG: CAPTCHA Verified! Token:', token);
            console.log('🔍 DEBUG: onSuccess function exists?', typeof onSuccess);
            hasVerified.current = true;
            
            // Close modal first
            console.log('🔍 DEBUG: Closing modal...');
            closeModal();
            
            // Then call success callback after a small delay
            setTimeout(() => {
              if (onSuccess) {
                console.log('🔍 DEBUG: Calling onSuccess with token');
                onSuccess(token);
              } else {
                console.warn('🔍 DEBUG: No onSuccess callback provided');
              }
            }, 100);
          },
          'error-callback': () => {
            console.error('✗ CAPTCHA error');
            hasVerified.current = false;
            setStatus('error');
            setErrorDetails('Verification failed');
          },
          'expired-callback': () => {
            console.log('⚠ CAPTCHA expired');
            hasVerified.current = false;
            if (window.grecaptcha && widgetId.current !== null) {
              try {
                window.grecaptcha.reset(widgetId.current);
              } catch (e) {
                console.warn('Reset failed:', e);
              }
            }
          }
        });

        widgetId.current = id;
        console.log('✓ Widget rendered! ID:', id);
        resolve(id);
        
      } catch (error) {
        console.error('✗ Render error:', error);
        reject(error);
      }
    });
  };

  const initializeCaptcha = async () => {
    if (isInitializing.current) {
      return;
    }

    console.log('\n=== CAPTCHA Init ===');
    isInitializing.current = true;
    setStatus('loading');
    setErrorDetails('');
    hasVerified.current = false;
    cleanupWidget();

    try {
      await loadCaptchaScript();
      await new Promise(resolve => setTimeout(resolve, 300));
      
      if (!containerRef.current) {
        throw new Error('Container ref is null - React render issue');
      }

      await renderCaptcha();
      
      console.log('✓✓✓ Success! ✓✓✓\n');
      setStatus('ready');
      
    } catch (error) {
      console.error('✗✗✗ Failed! ✗✗✗');
      console.error(error);
      
      setStatus('error');
      setErrorDetails(error?.message || 'Failed to load');
    } finally {
      isInitializing.current = false;
    }
  };

  const handleRetry = () => {
    isInitializing.current = false;
    hasVerified.current = false;
    setStatus('loading');
  };

  const handleReload = () => {
    if (widgetId.current !== null && window.grecaptcha?.reset) {
      try {
        window.grecaptcha.reset(widgetId.current);
        hasVerified.current = false;
      } catch (e) {
        handleRetry();
      }
    } else {
      handleRetry();
    }
  };

  // Only return the modal if shouldShow is true
  if (!shouldShow) return null;

  return (
    <Modal isOpen={true} onClose={closeModal} maxWidth="max-w-420" className={isAuthPage ? 'auth-page-modal' : ''}>
      <AuthHeader 
        title="Security Verification"
        subtitle="Please complete the security check to continue"
        showBackButton={true}
        onBack={closeModal}
        onClose={closeModal}
      />
      
      <div style={{ minHeight: '220px', padding: '20px 0' }}>
        <div 
          ref={containerRef}
          id="captcha-container-main"
          style={{ 
            minHeight: '78px',
            minWidth: '304px',
            display: status === 'ready' ? 'flex' : 'none',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '0 auto'
          }}
        />

        {(status === 'idle' || status === 'loading') && (
          <div className="captcha-loading">
            <div className="loading-spinner"></div>
            <p style={{ marginTop: '15px', fontWeight: '500' }}>
              Loading security check...
            </p>
          </div>
        )}

        {status === 'ready' && (
          <div style={{ textAlign: 'center', marginTop: '15px' }}>
            <button 
              type="button"
              onClick={handleReload}
              className="captcha-retry-btn"
            >
              <i className="fas fa-sync-alt"></i> Get New Challenge
            </button>
          </div>
        )}

        {status === 'error' && (
          <div className="captcha-error">
            <i className="fas fa-exclamation-triangle" style={{ fontSize: '32px', marginBottom: '12px', color: '#ef4444' }}></i>
            <p style={{ fontWeight: 'bold', fontSize: '16px' }}>
              Unable to load security check
            </p>
            {errorDetails && (
              <p style={{ fontSize: '13px', marginTop: '8px', color: 'var(--text)', opacity: 0.7 }}>
                {errorDetails}
              </p>
            )}
            <p style={{ fontSize: '12px', marginTop: '10px', color: 'var(--muted)' }}>
              Please check your internet connection or try again
            </p>
            <button 
              type="button"
              onClick={handleRetry}
              className="captcha-retry-btn"
              style={{ marginTop: '15px' }}
            >
              <i className="fas fa-redo"></i> Try Again
            </button>
          </div>
        )}
      </div>
      
      <div className="modal-footer">
        This helps us prevent spam and protect your account.
      </div>
    </Modal>
  );
};

export default CaptchaModal;