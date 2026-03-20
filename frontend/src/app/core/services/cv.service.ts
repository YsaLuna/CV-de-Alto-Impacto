import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { CvFormData, GeneratedCvResponse } from '../../features/cv-builder/models/cv.model';

@Injectable({
  providedIn: 'root',
})
export class CvService {
  private api = inject(ApiService);

  generateCv(payload: CvFormData): Observable<GeneratedCvResponse> {
    return this.api.post<GeneratedCvResponse>('/api/cv/generate', payload);
  }
}