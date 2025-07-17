import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

export interface WebsiteSection {
  id: string;
  title: string;
  content: string;
  type: 'home' | 'about' | 'footer' | 'contact' | 'divisions';
  metadata?: {
    keywords?: string[];
    description?: string;
    lastUpdated?: string;
  };
}

export interface DivisionData {
  id: string;
  name: string;
  description: string;
  features: string[];
  contact: string;
  website?: string;
  services: string[];
  technologies: string[];
}

export interface ContactInfo {
  general: {
    email: string;
    phone: string;
    address: string;
  };
  divisions: {
    [key: string]: {
      email: string;
      phone?: string;
      contactPerson?: string;
    };
  };
}

export interface WebsiteData {
  home: WebsiteSection;
  about: WebsiteSection;
  footer: WebsiteSection;
  contact: ContactInfo;
  divisions: DivisionData[];
  companyInfo: {
    name: string;
    description: string;
    mission: string;
    vision: string;
    values: string[];
    founded?: string;
    headquarters?: string;
  };
  socialMedia?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class WebsiteDataService {

  private websiteUrl = 'https://test.grand-hub.com';

  constructor(private http: HttpClient) {}

  /**
   * Extract all website data and generate JSON
   */
  extractWebsiteData(): Observable<WebsiteData> {
    // First try to fetch from the actual website
    return this.fetchWebsiteData().pipe(
      map(data => {
        if (data) {
          return data;
        }
        // Fallback to default data if website is not accessible
        return this.getDefaultWebsiteData();
      })
    );
  }

  /**
   * Fetch data from the actual website
   */
  private fetchWebsiteData(): Observable<WebsiteData | null> {
    // This would make HTTP requests to your website to extract content
    // For now, we'll return null to use fallback data
    // In a real implementation, you'd make requests to extract:
    // - Home page content
    // - About page content
    // - Contact information
    // - Division information
    // - Footer content
    
    return of(null);
  }

  /**
   * Extract content from a specific page
   */
  private extractPageContent(pageUrl: string): Observable<string> {
    // This would make an HTTP request to extract content from a specific page
    // You'd need to implement proper web scraping or use an API
    return of('');
  }

  /**
   * Generate JSON file for download
   */
  generateWebsiteDataJSON(): Observable<Blob> {
    return new Observable(observer => {
      this.extractWebsiteData().subscribe(data => {
        const jsonString = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        observer.next(blob);
        observer.complete();
      });
    });
  }

  /**
   * Get specific section data
   */
  getSectionData(sectionType: 'home' | 'about' | 'footer' | 'contact' | 'divisions'): Observable<any> {
    return this.extractWebsiteData().pipe(
      map(data => {
        switch (sectionType) {
          case 'home':
            return data.home;
          case 'about':
            return data.about;
          case 'footer':
            return data.footer;
          case 'contact':
            return data.contact;
          case 'divisions':
            return data.divisions;
          default:
            return null;
        }
      })
    );
  }

  /**
   * Get division by name
   */
  getDivisionByName(divisionName: string): Observable<DivisionData | null> {
    return this.extractWebsiteData().pipe(
      map(data => {
        return data.divisions.find(div => 
          div.name.toLowerCase().includes(divisionName.toLowerCase()) ||
          div.id.toLowerCase().includes(divisionName.toLowerCase())
        ) || null;
      })
    );
  }

  /**
   * Search across all content
   */
  searchContent(query: string): Observable<any[]> {
    return this.extractWebsiteData().pipe(
      map(data => {
        const results = [];
        const searchTerm = query.toLowerCase();

        // Search in home content
        if (data.home.content.toLowerCase().includes(searchTerm)) {
          results.push({
            type: 'home',
            title: data.home.title,
            content: data.home.content,
            relevance: this.calculateRelevance(data.home.content, searchTerm)
          });
        }

        // Search in about content
        if (data.about.content.toLowerCase().includes(searchTerm)) {
          results.push({
            type: 'about',
            title: data.about.title,
            content: data.about.content,
            relevance: this.calculateRelevance(data.about.content, searchTerm)
          });
        }

        // Search in divisions
        data.divisions.forEach(division => {
          if (division.name.toLowerCase().includes(searchTerm) ||
              division.description.toLowerCase().includes(searchTerm) ||
              division.features.some(f => f.toLowerCase().includes(searchTerm))) {
            results.push({
              type: 'division',
              title: division.name,
              content: division.description,
              features: division.features,
              relevance: this.calculateRelevance(division.description, searchTerm)
            });
          }
        });

        // Sort by relevance
        return results.sort((a, b) => b.relevance - a.relevance);
      })
    );
  }

  /**
   * Update website data with new content
   */
  updateWebsiteData(newData: WebsiteData): Observable<boolean> {
    // This would save the updated data to your backend or database
    console.log('Updating website data:', newData);
    return of(true);
  }

  /**
   * Extract data from Word document content
   */
  extractFromWordContent(content: string): WebsiteData {
    // Parse Word document content and extract structured data
    const lines = content.split('\n');
    const extractedData = this.getDefaultWebsiteData();

    // Simple parsing logic - you can enhance this based on your Word document structure
    let currentSection = '';
    let currentDivision: DivisionData | null = null;

    for (const line of lines) {
      const trimmedLine = line.trim();
      if (!trimmedLine) continue;

      const lowerLine = trimmedLine.toLowerCase();

      // Detect sections
      if (lowerLine.includes('company name:') || lowerLine.includes('company:')) {
        extractedData.companyInfo.name = trimmedLine.split(':')[1]?.trim() || 'Grand Technology';
      }
      else if (lowerLine.includes('mission:') || lowerLine.includes('mission statement:')) {
        extractedData.companyInfo.mission = trimmedLine.split(':')[1]?.trim() || '';
      }
      else if (lowerLine.includes('vision:') || lowerLine.includes('vision statement:')) {
        extractedData.companyInfo.vision = trimmedLine.split(':')[1]?.trim() || '';
      }
      else if (lowerLine.includes('description:') || lowerLine.includes('about:')) {
        extractedData.companyInfo.description = trimmedLine.split(':')[1]?.trim() || '';
      }
      else if (lowerLine.includes('contact:') || lowerLine.includes('email:')) {
        const email = trimmedLine.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
        if (email) {
          extractedData.contact.general.email = email[0];
        }
      }
      else if (lowerLine.includes('phone:') || lowerLine.includes('tel:')) {
        const phone = trimmedLine.match(/[\+]?[1-9][\d]{0,15}/);
        if (phone) {
          extractedData.contact.general.phone = phone[0];
        }
      }
      else if (lowerLine.includes('address:') || lowerLine.includes('location:')) {
        extractedData.contact.general.address = trimmedLine.split(':')[1]?.trim() || '';
      }
      // Detect divisions
      else if (lowerLine.includes('division') || lowerLine.includes('department') || lowerLine.includes('unit')) {
        if (currentDivision) {
          extractedData.divisions.push(currentDivision);
        }
        currentDivision = {
          id: `division-${extractedData.divisions.length + 1}`,
          name: trimmedLine,
          description: '',
          features: [],
          contact: '',
          services: [],
          technologies: []
        };
      }
      // Add features to current division
      else if (currentDivision && (lowerLine.includes('feature:') || lowerLine.includes('service:') || lowerLine.startsWith('•') || lowerLine.startsWith('-') || lowerLine.startsWith('*'))) {
        const feature = trimmedLine.replace(/^[•\-*]\s*/, '').replace(/^feature:\s*/i, '').replace(/^service:\s*/i, '');
        if (feature) {
          currentDivision.features.push(feature);
        }
      }
      // Add description to current division
      else if (currentDivision && !currentDivision.description && !lowerLine.includes('feature:') && !lowerLine.includes('service:')) {
        currentDivision.description = trimmedLine;
      }
    }

    // Add the last division if exists
    if (currentDivision) {
      extractedData.divisions.push(currentDivision);
    }

    return extractedData;
  }

  private calculateRelevance(content: string, searchTerm: string): number {
    const contentLower = content.toLowerCase();
    const termCount = (contentLower.match(new RegExp(searchTerm, 'g')) || []).length;
    const contentLength = content.length;
    return termCount / contentLength;
  }

  /**
   * Get default website data structure
   */
  private getDefaultWebsiteData(): WebsiteData {
    return {
      home: {
        id: 'home',
        title: 'Grand Technology - Home',
        content: `Welcome to Grand Technology, a leading technology company specializing in innovative solutions across multiple industries. We are committed to transforming businesses through cutting-edge technology and digital innovation.

Our comprehensive portfolio includes healthcare technology, gaming and entertainment platforms, telecommunications solutions, retail technology, custom software development, and value-added services.

With years of experience and a team of skilled professionals, we deliver exceptional results that drive growth and success for our clients worldwide.`,
        type: 'home',
        metadata: {
          keywords: ['technology', 'innovation', 'digital transformation', 'software development'],
          description: 'Leading technology company providing innovative solutions across multiple industries',
          lastUpdated: new Date().toISOString()
        }
      },
      about: {
        id: 'about',
        title: 'About Grand Technology',
        content: `Grand Technology is a forward-thinking technology company that has been at the forefront of digital innovation for over a decade. We specialize in creating cutting-edge solutions that transform industries and empower businesses to achieve their full potential.

Our mission is to leverage the latest technologies to solve complex business challenges and drive sustainable growth for our clients. We believe in the power of innovation and are committed to delivering exceptional value through our comprehensive range of services.

With a team of experienced professionals and a proven track record of success, we have established ourselves as a trusted partner for businesses seeking to embrace digital transformation and stay ahead in today's competitive landscape.`,
        type: 'about',
        metadata: {
          keywords: ['about us', 'company', 'mission', 'vision', 'values'],
          description: 'Learn about Grand Technology\'s mission, vision, and commitment to innovation',
          lastUpdated: new Date().toISOString()
        }
      },
      footer: {
        id: 'footer',
        title: 'Grand Technology Footer',
        content: `© 2024 Grand Technology. All rights reserved.

Connect with us:
- Email: info@grandtechnology.com
- Phone: +1 (555) 123-4567
- Address: 123 Tech Street, Innovation City

Follow us on social media for the latest updates and insights.`,
        type: 'footer',
        metadata: {
          keywords: ['contact', 'social media', 'footer'],
          description: 'Contact information and social media links',
          lastUpdated: new Date().toISOString()
        }
      },
      contact: {
        general: {
          email: 'info@grandtechnology.com',
          phone: '+1 (555) 123-4567',
          address: '123 Tech Street, Innovation City, IC 12345'
        },
        divisions: {
          'Grand Care': {
            email: 'care@grandtechnology.com',
            phone: '+1 (555) 123-4568',
            contactPerson: 'Healthcare Solutions Team'
          },
          'Grand Entertainment': {
            email: 'entertainment@grandtechnology.com',
            phone: '+1 (555) 123-4569',
            contactPerson: 'Gaming & Entertainment Team'
          },
          'Grand Network': {
            email: 'network@grandtechnology.com',
            phone: '+1 (555) 123-4570',
            contactPerson: 'Telecommunications Team'
          },
          'Grand Retail': {
            email: 'retail@grandtechnology.com',
            phone: '+1 (555) 123-4571',
            contactPerson: 'Retail Technology Team'
          },
          'Grand Solutions': {
            email: 'solutions@grandtechnology.com',
            phone: '+1 (555) 123-4572',
            contactPerson: 'Custom Solutions Team'
          },
          'Grand VAS': {
            email: 'vas@grandtechnology.com',
            phone: '+1 (555) 123-4573',
            contactPerson: 'Value Added Services Team'
          }
        }
      },
      divisions: [
        {
          id: 'grand-care',
          name: 'Grand Care',
          description: 'Healthcare technology solutions and digital health platforms designed to revolutionize patient care and medical services.',
          features: [
            'Telemedicine platforms',
            'Health monitoring systems',
            'Patient management tools',
            'Medical AI solutions',
            'Electronic health records',
            'Remote patient monitoring'
          ],
          contact: 'care@grandtechnology.com',
          services: [
            'Healthcare software development',
            'Medical device integration',
            'Health data analytics',
            'Telemedicine solutions',
            'Patient engagement platforms'
          ],
          technologies: [
            'AI/ML for healthcare',
            'IoT medical devices',
            'Cloud healthcare platforms',
            'Mobile health apps',
            'Blockchain for health records'
          ]
        },
        {
          id: 'grand-entertainment',
          name: 'Grand Entertainment',
          description: 'Gaming and entertainment technology solutions that create immersive experiences and engaging digital content.',
          features: [
            'Mobile gaming platforms',
            'VR/AR experiences',
            'Interactive entertainment',
            'Gaming analytics',
            'Live streaming solutions',
            'Esports platforms'
          ],
          contact: 'entertainment@grandtechnology.com',
          services: [
            'Game development',
            'VR/AR content creation',
            'Gaming platform development',
            'Esports tournament systems',
            'Streaming technology'
          ],
          technologies: [
            'Unity/Unreal Engine',
            'VR/AR development',
            'Cloud gaming',
            'Mobile game development',
            'Real-time streaming'
          ]
        },
        {
          id: 'grand-network',
          name: 'Grand Network',
          description: 'Telecommunications and networking solutions that power the digital infrastructure of tomorrow.',
          features: [
            '5G infrastructure',
            'Network optimization',
            'IoT connectivity',
            'Cloud networking',
            'Network security',
            'SDN/NFV solutions'
          ],
          contact: 'network@grandtechnology.com',
          services: [
            'Network infrastructure design',
            '5G deployment',
            'IoT network solutions',
            'Cloud networking',
            'Network security'
          ],
          technologies: [
            '5G technology',
            'Software-defined networking',
            'Network virtualization',
            'IoT protocols',
            'Cloud networking'
          ]
        },
        {
          id: 'grand-retail',
          name: 'Grand Retail',
          description: 'Retail technology and e-commerce solutions that transform the shopping experience and optimize business operations.',
          features: [
            'POS systems',
            'Inventory management',
            'Customer analytics',
            'Omnichannel retail',
            'E-commerce platforms',
            'Retail automation'
          ],
          contact: 'retail@grandtechnology.com',
          services: [
            'Retail software development',
            'E-commerce solutions',
            'Inventory management systems',
            'Customer analytics',
            'Omnichannel integration'
          ],
          technologies: [
            'Retail automation',
            'E-commerce platforms',
            'Inventory management',
            'Customer analytics',
            'Payment processing'
          ]
        },
        {
          id: 'grand-solutions',
          name: 'Grand Solutions',
          description: 'Custom technology solutions and consulting services that address unique business challenges and drive digital transformation.',
          features: [
            'Custom software development',
            'System integration',
            'Technology consulting',
            'Digital transformation',
            'Legacy system modernization',
            'Cloud migration'
          ],
          contact: 'solutions@grandtechnology.com',
          services: [
            'Custom software development',
            'System integration',
            'Technology consulting',
            'Digital transformation',
            'Legacy modernization'
          ],
          technologies: [
            'Custom development',
            'System integration',
            'Cloud migration',
            'Legacy modernization',
            'Digital transformation'
          ]
        },
        {
          id: 'grand-vas',
          name: 'Grand VAS',
          description: 'Value Added Services and mobile solutions that enhance user experience and provide innovative mobile services.',
          features: [
            'Mobile payments',
            'SMS services',
            'Location-based services',
            'Mobile marketing',
            'Mobile banking',
            'Mobile commerce'
          ],
          contact: 'vas@grandtechnology.com',
          services: [
            'Mobile payment solutions',
            'SMS gateway services',
            'Location-based services',
            'Mobile marketing',
            'Mobile banking'
          ],
          technologies: [
            'Mobile payments',
            'SMS gateways',
            'GPS/Location services',
            'Mobile marketing',
            'Mobile banking'
          ]
        }
      ],
      companyInfo: {
        name: 'Grand Technology',
        description: 'A leading technology company specializing in innovative solutions across multiple industries including healthcare, entertainment, telecommunications, retail, and custom software development.',
        mission: 'To transform industries through cutting-edge technology solutions that drive innovation and create sustainable value for our clients.',
        vision: 'To be the global leader in innovative technology services, recognized for our commitment to excellence, innovation, and customer success.',
        values: [
          'Innovation Excellence',
          'Customer Focus',
          'Quality Assurance',
          'Continuous Improvement',
          'Integrity and Trust',
          'Collaboration and Teamwork'
        ],
        founded: '2010',
        headquarters: 'Innovation City, Tech State'
      },
      socialMedia: {
        linkedin: 'https://linkedin.com/company/grand-technology',
        twitter: 'https://twitter.com/grandtech',
        facebook: 'https://facebook.com/grandtechnology',
        instagram: 'https://instagram.com/grandtechnology'
      }
    };
  }
} 