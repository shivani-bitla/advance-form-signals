import { TestBed } from '@angular/core/testing';

import { DataExtractor } from './data-extractor';

describe('DataExtractor', () => {
  let service: DataExtractor;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DataExtractor);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
