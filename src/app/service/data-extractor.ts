import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Animals } from '../interface/animals';

@Injectable({
  providedIn: 'root',
})
export class DataExtractor {
  private http = inject(HttpClient);
  private filePath = 'assets/data/animals.json';

  extractAnimalData(): Observable<Partial<Animals>[]> {
    return this.http.get<Animals[]>(this.filePath).pipe(
      map((data) =>
        data.map((animal) => ({
          name: animal.name,
          diet: animal.diet,
          socialStructure: animal.socialStructure,
          conservationStatus: animal.conservationStatus,
          family: animal.family,
        }))
      )
    );
  }
}
