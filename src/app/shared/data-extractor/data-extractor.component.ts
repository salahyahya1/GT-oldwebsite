import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebsiteDataService, WebsiteData, DivisionData } from '../../core/services/website-data.service';

@Component({
  selector: 'app-data-extractor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="data-extractor-container">
      <div class="extractor-header">
        <h2>Website Data Extractor</h2>
        <p>Upload your Word file or manually input website data to generate JSON for the chatbot</p>
      </div>

      <div class="extractor-content">
        <!-- File Upload Section -->
        <div class="upload-section">
          <h3>📄 Upload Word Document</h3>
          <div class="file-upload-area" 
               (dragover)="onDragOver($event)" 
               (dragleave)="onDragLeave($event)"
               (drop)="onFileDrop($event)"
               [class.dragover]="isDragOver">
            <div class="upload-content">
              <div class="upload-icon">📁</div>
              <p>Drag and drop your Word file here</p>
              <p>or</p>
              <input type="file" 
                     #fileInput 
                     accept=".doc,.docx,.txt" 
                     (change)="onFileSelected($event)"
                     style="display: none;">
              <button class="upload-btn" (click)="fileInput.click()">
                Choose File
              </button>
            </div>
          </div>
          
          <div class="file-info" *ngIf="selectedFile">
            <p>📎 Selected file: {{ selectedFile.name }}</p>
            <button class="process-btn" (click)="processFile()">
              Process File
            </button>
          </div>
        </div>

        <!-- Manual Data Input Section -->
        <div class="manual-input-section">
          <h3>✏️ Manual Data Input</h3>
          
          <div class="input-group">
            <label>Company Name:</label>
            <input type="text" [(ngModel)]="manualData.companyInfo.name" placeholder="Grand Technology">
          </div>

          <div class="input-group">
            <label>Company Description:</label>
            <textarea [(ngModel)]="manualData.companyInfo.description" 
                      placeholder="Brief description of your company..."></textarea>
          </div>

          <div class="input-group">
            <label>Mission:</label>
            <textarea [(ngModel)]="manualData.companyInfo.mission" 
                      placeholder="Company mission statement..."></textarea>
          </div>

          <div class="input-group">
            <label>Vision:</label>
            <textarea [(ngModel)]="manualData.companyInfo.vision" 
                      placeholder="Company vision statement..."></textarea>
          </div>

          <div class="input-group">
            <label>Contact Email:</label>
            <input type="email" [(ngModel)]="manualData.contact.general.email" placeholder="info@company.com">
          </div>

          <div class="input-group">
            <label>Contact Phone:</label>
            <input type="tel" [(ngModel)]="manualData.contact.general.phone" placeholder="+1 (555) 123-4567">
          </div>

          <div class="input-group">
            <label>Address:</label>
            <textarea [(ngModel)]="manualData.contact.general.address" 
                      placeholder="Company address..."></textarea>
          </div>
        </div>

        <!-- Divisions Section -->
        <div class="divisions-section">
          <h3>🏢 Divisions/Departments</h3>
          
          <div class="divisions-list">
            <div class="division-item" *ngFor="let division of manualData.divisions; let i = index">
              <div class="division-header">
                <h4>Division {{ i + 1 }}</h4>
                <button class="remove-btn" (click)="removeDivision(i)">❌</button>
              </div>
              
              <div class="division-inputs">
                <input type="text" [(ngModel)]="division.name" placeholder="Division Name">
                <textarea [(ngModel)]="division.description" placeholder="Division Description"></textarea>
                <input type="email" [(ngModel)]="division.contact" placeholder="Division Contact Email">
                
                <div class="features-section">
                  <label>Features:</label>
                  <div class="tags-input">
                    <span class="tag" *ngFor="let feature of division.features; let j = index">
                      {{ feature }}
                      <button (click)="removeFeature(i, j)">×</button>
                    </span>
                    <input type="text" 
                           [(ngModel)]="newFeatures[i]" 
                           (keyup.enter)="addFeature(i)"
                           placeholder="Add feature...">
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <button class="add-division-btn" (click)="addDivision()">
            ➕ Add Division
          </button>
        </div>

        <!-- Generate JSON Section -->
        <div class="generate-section">
          <h3>🔧 Generate JSON</h3>
          
          <div class="generate-options">
            <button class="generate-btn" (click)="generateJSON()">
              📄 Generate Website Data JSON
            </button>
            
            <button class="download-btn" (click)="downloadJSON()" *ngIf="generatedJSON">
              💾 Download JSON File
            </button>
          </div>

          <div class="json-preview" *ngIf="generatedJSON">
            <h4>JSON Preview:</h4>
            <pre>{{ generatedJSON | json }}</pre>
          </div>
        </div>

        <!-- Chatbot Integration -->
        <div class="chatbot-integration">
          <h3>🤖 Chatbot Integration</h3>
          
          <div class="integration-options">
            <button class="update-chatbot-btn" (click)="updateChatbotData()">
              🔄 Update Chatbot with New Data
            </button>
            
            <button class="test-chatbot-btn" (click)="testChatbotSearch()">
              🔍 Test Chatbot Search
            </button>
          </div>

          <div class="search-test" *ngIf="searchResults.length > 0">
            <h4>Search Results:</h4>
            <div class="search-result" *ngFor="let result of searchResults">
              <h5>{{ result.title }}</h5>
              <p>{{ result.content }}</p>
              <span class="result-type">{{ result.type }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./data-extractor.component.scss']
})
export class DataExtractorComponent implements OnInit {
  selectedFile: File | null = null;
  isDragOver = false;
  generatedJSON: string | null = null;
  searchResults: any[] = [];
  newFeatures: string[] = [];

  manualData: WebsiteData = {
    home: {
      id: 'home',
      title: 'Home',
      content: '',
      type: 'home'
    },
    about: {
      id: 'about',
      title: 'About',
      content: '',
      type: 'about'
    },
    footer: {
      id: 'footer',
      title: 'Footer',
      content: '',
      type: 'footer'
    },
    contact: {
      general: {
        email: '',
        phone: '',
        address: ''
      },
      divisions: {}
    },
    divisions: [],
    companyInfo: {
      name: '',
      description: '',
      mission: '',
      vision: '',
      values: []
    }
  };

  constructor(private websiteDataService: WebsiteDataService) {}

  ngOnInit() {
    this.addDivision(); // Add one default division
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;
  }

  onFileDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;
    
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.selectedFile = files[0];
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  processFile() {
    if (!this.selectedFile) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      this.parseWordContent(content);
    };
    reader.readAsText(this.selectedFile);
  }

  parseWordContent(content: string) {
    // Simple parsing logic - in a real implementation, you'd use a proper Word parser
    const lines = content.split('\n');
    
    // Try to extract company information
    for (const line of lines) {
      if (line.toLowerCase().includes('company') || line.toLowerCase().includes('name')) {
        this.manualData.companyInfo.name = line.trim();
      }
      if (line.toLowerCase().includes('mission')) {
        this.manualData.companyInfo.mission = line.trim();
      }
      if (line.toLowerCase().includes('vision')) {
        this.manualData.companyInfo.vision = line.trim();
      }
      if (line.toLowerCase().includes('@') && line.toLowerCase().includes('.com')) {
        this.manualData.contact.general.email = line.trim();
      }
    }

    // Extract divisions (look for division patterns)
    const divisionPatterns = ['division', 'department', 'unit', 'team'];
    let currentDivision: DivisionData | null = null;

    for (const line of lines) {
      const lowerLine = line.toLowerCase();
      
      if (divisionPatterns.some(pattern => lowerLine.includes(pattern))) {
        if (currentDivision) {
          this.manualData.divisions.push(currentDivision);
        }
        currentDivision = {
          id: `division-${this.manualData.divisions.length + 1}`,
          name: line.trim(),
          description: '',
          features: [],
          contact: '',
          services: [],
          technologies: []
        };
      } else if (currentDivision && line.trim()) {
        if (!currentDivision.description) {
          currentDivision.description = line.trim();
        } else {
          currentDivision.features.push(line.trim());
        }
      }
    }

    if (currentDivision) {
      this.manualData.divisions.push(currentDivision);
    }
  }

  addDivision() {
    const newDivision: DivisionData = {
      id: `division-${this.manualData.divisions.length + 1}`,
      name: '',
      description: '',
      features: [],
      contact: '',
      services: [],
      technologies: []
    };
    this.manualData.divisions.push(newDivision);
    this.newFeatures.push('');
  }

  removeDivision(index: number) {
    this.manualData.divisions.splice(index, 1);
    this.newFeatures.splice(index, 1);
  }

  addFeature(divisionIndex: number) {
    const feature = this.newFeatures[divisionIndex];
    if (feature && feature.trim()) {
      this.manualData.divisions[divisionIndex].features.push(feature.trim());
      this.newFeatures[divisionIndex] = '';
    }
  }

  removeFeature(divisionIndex: number, featureIndex: number) {
    this.manualData.divisions[divisionIndex].features.splice(featureIndex, 1);
  }

  generateJSON() {
    // Update contact divisions
    this.manualData.contact.divisions = {};
    this.manualData.divisions.forEach(division => {
      this.manualData.contact.divisions[division.name] = {
        email: division.contact,
        contactPerson: `${division.name} Team`
      };
    });

    this.generatedJSON = JSON.stringify(this.manualData, null, 2);
  }

  downloadJSON() {
    if (!this.generatedJSON) return;

    const blob = new Blob([this.generatedJSON], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'website-data.json';
    a.click();
    window.URL.revokeObjectURL(url);
  }

  updateChatbotData() {
    // This would update the chatbot's knowledge base
    console.log('Updating chatbot with new data:', this.manualData);
    // In a real implementation, you'd send this data to the chatbot service
  }

  testChatbotSearch() {
    // Test the search functionality
    this.websiteDataService.searchContent('technology').subscribe(results => {
      this.searchResults = results;
    });
  }
} 