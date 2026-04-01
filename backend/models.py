"""Pydantic models for the legal discovery research agent."""

from pydantic import BaseModel
from typing import Optional, List, Dict, Any


class DiscoveryRequest(BaseModel):
    company_name: str
    location: Optional[str] = None


class Source(BaseModel):
    title: str
    url: str
    favicon: Optional[str] = None


class CompanyInfoData(BaseModel):
    legal_name: Optional[str] = None
    address: Optional[str] = None
    industry: Optional[str] = None
    naics_code: Optional[str] = None
    employees: Optional[str] = None
    revenue: Optional[str] = None
    founded: Optional[str] = None
    leadership: Optional[str] = None
    ownership: Optional[str] = None
    summary: Optional[str] = None


class AdverseNewsItem(BaseModel):
    headline: str
    date: Optional[str] = None
    summary: str
    urls: Optional[List[str]] = None


class AdverseNewsData(BaseModel):
    items: List[AdverseNewsItem] = []
    overall_assessment: Optional[str] = None


class LegalPrecedentData(BaseModel):
    key_rulings: Optional[str] = None
    industry_precedent: Optional[str] = None
    appellate_decisions: Optional[str] = None
    regulatory_decisions: Optional[str] = None
    legal_theories: Optional[str] = None
    summary: Optional[str] = None


class ProductsServicesData(BaseModel):
    products: Optional[str] = None
    services: Optional[str] = None
    market_segments: Optional[str] = None
    competitive_positioning: Optional[str] = None
    summary: Optional[str] = None


class LitigationHistoryData(BaseModel):
    litigation_cases: Optional[str] = None
    settlements: Optional[str] = None
    regulatory_actions: Optional[str] = None
    court_filings: Optional[str] = None
    summary: Optional[str] = None


class DiscoveryResponse(BaseModel):
    company_name: str
    location: Optional[str] = None
    company_info: Optional[Dict[str, Any]] = None
    adverse_news: Optional[Dict[str, Any]] = None
    legal_precedent: Optional[Dict[str, Any]] = None
    products_services: Optional[Dict[str, Any]] = None
    litigation_history: Optional[Dict[str, Any]] = None
    sources: Optional[Dict[str, List[Source]]] = None
