import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { gsap } from 'gsap';
import { WebsiteDataService, WebsiteData, DivisionData } from '../../core/services/website-data.service';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  typing?: boolean;
  animationState?: 'entering' | 'visible' | 'exiting';
}

@Component({
  selector: 'app-ai-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-chatbot.component.html',
  styleUrls: ['./ai-chatbot.component.scss']
})
export class AiChatbotComponent implements OnInit, AfterViewInit {
  @ViewChild('chatContainer') chatContainer!: ElementRef;
  @ViewChild('messagesContainer') messagesContainer!: ElementRef;
  @ViewChild('robotHead') robotHead!: ElementRef;
  @ViewChild('particleContainer') particleContainer!: ElementRef;
  
  isOpen = false;
  isMinimized = false;
  messages: Message[] = [];
  currentMessage = '';
  isTyping = false;
  isProcessing = false;
  isHovering = false;
  mousePosition = { x: 0, y: 0 };
  robotEyes = { left: { x: 0, y: 0 }, right: { x: 0, y: 0 } };
  particleSystem: any[] = [];
  isThinking = false;
  thinkingIntensity = 0;
  
  // Website data for responses
  private websiteData: WebsiteData | null = null;

  constructor(private websiteDataService: WebsiteDataService) {}

  ngOnInit() {
    // Load website data
    this.loadWebsiteData();
    
    // Add welcome message
    this.addMessage("Welcome to Grand Technology! I'm your AI assistant, ready to help you discover our innovative solutions. What would you like to know?", false);
  }

  private loadWebsiteData() {
    this.websiteDataService.extractWebsiteData().subscribe(data => {
      this.websiteData = data;
      console.log('Website data loaded:', data);
    });
  }

  ngAfterViewInit() {
    // Initial animation setup
    gsap.set('.chatbot-container', { 
      scale: 0, 
      opacity: 0,
      transformOrigin: 'bottom right'
    });

    // Initialize particle system
    this.initParticleSystem();
    
    // Start robot idle animations
    this.startRobotIdleAnimations();
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    this.mousePosition = { x: event.clientX, y: event.clientY };
    this.updateRobotEyes();
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    this.isHovering = true;
    this.animateRobotExcitement();
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.isHovering = false;
    this.resetRobotAnimations();
  }

  private initParticleSystem() {
    if (!this.particleContainer) return;
    
    const container = this.particleContainer.nativeElement;
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 3 + 's';
      particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
      container.appendChild(particle);
    }
  }

  private startRobotIdleAnimations() {
    // Breathing animation
    gsap.to('.robot-head', {
      scale: 1.05,
      duration: 2,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });

    // Antenna pulse
    gsap.to('.antenna-tip', {
      scale: 1.2,
      duration: 1.5,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });

    // Body lights sequence
    gsap.to('.light', {
      opacity: 1,
      duration: 0.5,
      stagger: 0.3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });
  }

  private updateRobotEyes() {
    if (!this.robotHead) return;
    
    const rect = this.robotHead.nativeElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (this.mousePosition.x - centerX) / 50;
    const deltaY = (this.mousePosition.y - centerY) / 50;
    
    this.robotEyes.left.x = Math.max(-2, Math.min(2, deltaX));
    this.robotEyes.left.y = Math.max(-2, Math.min(2, deltaY));
    this.robotEyes.right.x = this.robotEyes.left.x;
    this.robotEyes.right.y = this.robotEyes.left.y;
  }

  private animateRobotExcitement() {
    gsap.to('.robot-head', {
      scale: 1.1,
      duration: 0.3,
      ease: 'back.out(1.7)'
    });

    gsap.to('.antenna-tip', {
      scale: 1.5,
      duration: 0.3,
      ease: 'back.out(1.7)'
    });

    // Sparkle effect
    this.createSparkleEffect();
  }

  private resetRobotAnimations() {
    gsap.to('.robot-head', {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    });

    gsap.to('.antenna-tip', {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
  }

  private createSparkleEffect() {
    for (let i = 0; i < 5; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      sparkle.style.left = Math.random() * 100 + '%';
      sparkle.style.top = Math.random() * 100 + '%';
      sparkle.style.animationDelay = Math.random() * 0.5 + 's';
      
      if (this.chatContainer) {
        this.chatContainer.nativeElement.appendChild(sparkle);
        
        setTimeout(() => {
          sparkle.remove();
        }, 1000);
      }
    }
  }

  toggleChat() {
    this.isOpen = !this.isOpen;
    this.isMinimized = false;
    
    if (this.isOpen) {
      this.animateOpen();
      this.startThinkingAnimation();
    } else {
      this.animateClose();
      this.stopThinkingAnimation();
    }
  }

  minimizeChat() {
    this.isMinimized = !this.isMinimized;
    
    if (this.isMinimized) {
      gsap.to('.chatbot-window', {
        height: '60px',
        duration: 0.3,
        ease: 'power2.inOut'
      });
      
      // Hide messages and input when minimized
      gsap.to('.messages-container, .input-container', {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.inOut'
      });
    } else {
      gsap.to('.chatbot-window', {
        height: '500px',
        duration: 0.3,
        ease: 'power2.inOut'
      });
      
      // Show messages and input when expanded
      gsap.to('.messages-container, .input-container', {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.inOut',
        delay: 0.1
      });
    }
  }

  private animateOpen() {
    // 3D flip animation
    gsap.fromTo('.chatbot-container', {
      scale: 0,
      opacity: 0,
      rotationY: -90,
      transformOrigin: 'bottom right'
    }, {
      scale: 1,
      opacity: 1,
      rotationY: 0,
      duration: 0.6,
      ease: 'back.out(1.7)'
    });

    // Particle burst effect
    this.createParticleBurst();

    // Animate messages in sequence with 3D effect
    gsap.fromTo('.message', {
      y: 50,
      opacity: 0,
      rotationX: -15,
      scale: 0.8
    }, {
      y: 0,
      opacity: 1,
      rotationX: 0,
      scale: 1,
      duration: 0.5,
      stagger: 0.1,
      delay: 0.3,
      ease: 'back.out(1.7)'
    });
  }

  private animateClose() {
    gsap.to('.chatbot-container', {
      scale: 0,
      opacity: 0,
      rotationY: 90,
      duration: 0.4,
      ease: 'power2.inOut',
      transformOrigin: 'bottom right'
    });
  }

  private createParticleBurst() {
    for (let i = 0; i < 15; i++) {
      const particle = document.createElement('div');
      particle.className = 'burst-particle';
      particle.style.setProperty('--angle', (i * 24) + 'deg');
      particle.style.setProperty('--distance', (Math.random() * 100 + 50) + 'px');
      
      if (this.chatContainer) {
        this.chatContainer.nativeElement.appendChild(particle);
        
        setTimeout(() => {
          particle.remove();
        }, 1000);
      }
    }
  }

  private startThinkingAnimation() {
    this.isThinking = true;
    this.thinkingIntensity = 0;
    
    const thinkingAnimation = () => {
      if (!this.isThinking) return;
      
      this.thinkingIntensity = Math.sin(Date.now() * 0.01) * 0.5 + 0.5;
      
      gsap.to('.robot-head', {
        scale: 1 + this.thinkingIntensity * 0.1,
        duration: 0.1
      });
      
      gsap.to('.antenna-tip', {
        scale: 1 + this.thinkingIntensity * 0.3,
        duration: 0.1
      });
      
      requestAnimationFrame(thinkingAnimation);
    };
    
    thinkingAnimation();
  }

  private stopThinkingAnimation() {
    this.isThinking = false;
    gsap.to('.robot-head', {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
    
    gsap.to('.antenna-tip', {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
  }

  sendMessage() {
    if (!this.currentMessage.trim() || this.isProcessing) return;

    // Add user message with 3D animation
    this.addMessage(this.currentMessage, true);
    const userMessage = this.currentMessage;
    this.currentMessage = '';

    // Simulate AI typing with enhanced effects
    this.isTyping = true;
    this.isProcessing = true;
    this.scrollToBottom();
    this.animateRobotThinking();

    // Simulate response delay
    setTimeout(() => {
      this.isTyping = false;
      this.isProcessing = false;
      this.stopRobotThinking();
      const response = this.generateResponseFromWebsiteData(userMessage);
      this.addMessage(response, false);
      this.scrollToBottom();
    }, 1000 + Math.random() * 1500);
  }

  private animateRobotThinking() {
    // Intense thinking animation
    gsap.to('.robot-head', {
      scale: 1.15,
      duration: 0.5,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });

    gsap.to('.antenna-tip', {
      scale: 1.8,
      duration: 0.3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });

    // Rapid eye movement
    gsap.to('.eye-pupil', {
      x: 'random(-3, 3)',
      y: 'random(-3, 3)',
      duration: 0.2,
      ease: 'power2.inOut',
      repeat: -1,
      yoyo: true
    });
  }

  private stopRobotThinking() {
    gsap.killTweensOf('.robot-head');
    gsap.killTweensOf('.antenna-tip');
    gsap.killTweensOf('.eye-pupil');
    
    gsap.to('.robot-head', {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
    
    gsap.to('.antenna-tip', {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
  }

  private addMessage(text: string, isUser: boolean) {
    const message: Message = {
      id: Date.now().toString(),
      text: text,
      isUser: isUser,
      timestamp: new Date(),
      animationState: 'entering'
    };

    this.messages.push(message);
    this.scrollToBottom();

    // Animate message entry
    setTimeout(() => {
      message.animationState = 'visible';
    }, 100);
  }

  private generateResponseFromWebsiteData(userMessage: string): string {
    if (!this.websiteData) {
      return "I'm sorry, I don't have access to the website data at the moment. Please try again later.";
    }

    const message = userMessage.toLowerCase();
    
    // Check for division inquiries
    for (const division of this.websiteData.divisions) {
      if (message.includes(division.name.toLowerCase()) || 
          message.includes(division.name.split(' ')[1].toLowerCase())) {
        return `<strong>${division.name}</strong><br><br>${division.description}<br><br><strong>Key Features:</strong><br>• ${division.features.join('<br>• ')}<br><br><strong>Services:</strong><br>• ${division.services.join('<br>• ')}<br><br><strong>Technologies:</strong><br>• ${division.technologies.join('<br>• ')}<br><br><strong>Contact:</strong> ${division.contact}`;
      }
    }

    // Check for company information
    if (message.includes('company') || message.includes('about') || message.includes('who')) {
      return `<strong>${this.websiteData.companyInfo.name}</strong><br><br>${this.websiteData.companyInfo.description}<br><br><strong>Mission:</strong> ${this.websiteData.companyInfo.mission}<br><br><strong>Vision:</strong> ${this.websiteData.companyInfo.vision}<br><br><strong>Core Values:</strong><br>• ${this.websiteData.companyInfo.values.join('<br>• ')}`;
    }

    // Check for contact information
    if (message.includes('contact') || message.includes('email') || message.includes('phone') || message.includes('reach')) {
      let contactResponse = `<strong>Contact Information:</strong><br><br><strong>General Inquiries:</strong><br>Email: ${this.websiteData.contact.general.email}<br>Phone: ${this.websiteData.contact.general.phone}<br>Address: ${this.websiteData.contact.general.address}<br><br><strong>Division Contacts:</strong>`;
      
      for (const [divisionName, contactInfo] of Object.entries(this.websiteData.contact.divisions)) {
        contactResponse += `<br>• ${divisionName}: ${contactInfo.email}`;
      }
      
      return contactResponse;
    }

    // Check for divisions overview
    if (message.includes('divisions') || message.includes('departments') || message.includes('services')) {
      let divisionsResponse = `<strong>Our Divisions:</strong><br><br>`;
      
      this.websiteData.divisions.forEach(division => {
        divisionsResponse += `<strong>• ${division.name}</strong> - ${division.description}<br>`;
      });
      
      return divisionsResponse;
    }

    // Check for home page content
    if (message.includes('home') || message.includes('welcome') || message.includes('overview')) {
      return `<strong>${this.websiteData.home.title}</strong><br><br>${this.websiteData.home.content}`;
    }

    // Check for about page content
    if (message.includes('about') || message.includes('mission') || message.includes('vision')) {
      return `<strong>${this.websiteData.about.title}</strong><br><br>${this.websiteData.about.content}`;
    }

    // Check for social media
    if (message.includes('social') || message.includes('linkedin') || message.includes('twitter') || message.includes('facebook')) {
      if (this.websiteData.socialMedia) {
        let socialResponse = `<strong>Connect with us on social media:</strong><br><br>`;
        
        if (this.websiteData.socialMedia.linkedin) {
          socialResponse += `• LinkedIn: ${this.websiteData.socialMedia.linkedin}<br>`;
        }
        if (this.websiteData.socialMedia.twitter) {
          socialResponse += `• Twitter: ${this.websiteData.socialMedia.twitter}<br>`;
        }
        if (this.websiteData.socialMedia.facebook) {
          socialResponse += `• Facebook: ${this.websiteData.socialMedia.facebook}<br>`;
        }
        if (this.websiteData.socialMedia.instagram) {
          socialResponse += `• Instagram: ${this.websiteData.socialMedia.instagram}<br>`;
        }
        
        return socialResponse;
      }
    }

    // Search across all content
    const searchResults = this.searchInWebsiteData(message);
    if (searchResults.length > 0) {
      const bestMatch = searchResults[0];
      return `<strong>${bestMatch.title}</strong><br><br>${bestMatch.content}`;
    }

    // Default response
    return `Thank you for your question! I'm here to help you learn more about ${this.websiteData.companyInfo.name}. You can ask me about our divisions, services, contact information, or any specific questions about our company.`;
  }

  private searchInWebsiteData(query: string): any[] {
    if (!this.websiteData) return [];

    const results = [];
    const searchTerm = query.toLowerCase();

    // Search in home content
    if (this.websiteData.home.content.toLowerCase().includes(searchTerm)) {
      results.push({
        title: this.websiteData.home.title,
        content: this.websiteData.home.content,
        relevance: this.calculateRelevance(this.websiteData.home.content, searchTerm)
      });
    }

    // Search in about content
    if (this.websiteData.about.content.toLowerCase().includes(searchTerm)) {
      results.push({
        title: this.websiteData.about.title,
        content: this.websiteData.about.content,
        relevance: this.calculateRelevance(this.websiteData.about.content, searchTerm)
      });
    }

    // Search in divisions
    this.websiteData.divisions.forEach(division => {
      if (division.name.toLowerCase().includes(searchTerm) ||
          division.description.toLowerCase().includes(searchTerm) ||
          division.features.some(f => f.toLowerCase().includes(searchTerm))) {
        results.push({
          title: division.name,
          content: division.description,
          relevance: this.calculateRelevance(division.description, searchTerm)
        });
      }
    });

    // Sort by relevance
    return results.sort((a, b) => b.relevance - a.relevance);
  }

  private calculateRelevance(content: string, searchTerm: string): number {
    const contentLower = content.toLowerCase();
    const termCount = (contentLower.match(new RegExp(searchTerm, 'g')) || []).length;
    const contentLength = content.length;
    return termCount / contentLength;
  }

  private scrollToBottom() {
    setTimeout(() => {
      if (this.messagesContainer) {
        const container = this.messagesContainer.nativeElement;
        container.scrollTop = container.scrollHeight;
      }
    }, 100);
  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  formatMessage(text: string): string {
    return text.replace(/\n/g, '<br>');
  }

  getRobotEyeStyle(eye: 'left' | 'right'): any {
    const eyeData = this.robotEyes[eye];
    return {
      transform: `translate(${eyeData.x}px, ${eyeData.y}px)`
    };
  }
} 