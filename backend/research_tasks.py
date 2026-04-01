"""Research task configurations for the legal discovery categories."""

from datetime import date
from typing import Dict, Any, Optional


def _location_clause(location: Optional[str]) -> str:
    return f" located in {location}" if location else ""


def get_research_tasks(company_name: str, location: Optional[str] = None) -> Dict[str, Dict[str, Any]]:
    """
    Return the research category configs, each with a query and output_schema
    for the Tavily Research API, tailored for legal discovery research.
    """
    loc = _location_clause(location)
    today = date.today().strftime("%B %d, %Y")

    return {
        "company_info": {
            "query": (
                f"As of {today}, provide a comprehensive entity profile for {company_name}{loc} "
                f"for litigation and legal discovery purposes. "
                f"Include: legal/registered name, headquarters address, industry classification, "
                f"NAICS code, number of employees, annual revenue (fiscal year 2025), year founded, "
                f"executive leadership team (CEO, CFO, COO, CTO, General Counsel, SVPs, Presidents, etc.), "
                f"and ownership structure (public/private, parent company, subsidiaries, major shareholders)."
            ),
            "output_schema": {
                "properties": {
                    "legal_name": {"type": "string", "description": "Official registered legal name of the entity"},
                    "address": {"type": "string", "description": "Headquarters address"},
                    "industry": {"type": "string", "description": "Primary industry and sub-industry"},
                    "naics_code": {"type": "string", "description": "NAICS industry classification code"},
                    "employees": {"type": "string", "description": "Approximate number of employees"},
                    "revenue": {"type": "string", "description": "Most recent annual revenue with currency (fiscal year 2025 if available)"},
                    "founded": {"type": "string", "description": "Year the entity was founded"},
                    "leadership": {"type": "string", "description": "Executive leadership team: C-suite, General Counsel, SVPs, Presidents, and other senior executives. Do NOT include board members or board chair. Format as semicolon-separated entries like 'CEO: Name; General Counsel: Name; CFO: Name'"},
                    "ownership": {"type": "string", "description": "Ownership structure: public/private, parent company, subsidiaries, major shareholders"},
                    "summary": {"type": "string", "description": "Brief 2-3 sentence overview of the entity"},
                    "website": {"type": "string", "description": "Entity's primary website domain (e.g. 'jnj.com', 'apple.com'). Just the domain, no protocol or path."},
                },
                "required": ["legal_name", "summary", "website"],
            },
        },
        "adverse_news": {
            "query": (
                f"As of {today}, find adverse news, lawsuits, regulatory actions, sanctions, consent decrees, "
                f"legal controversies, government investigations, whistleblower complaints, and reputational issues "
                f"involving {company_name}{loc} from the past 5 years. "
                f"Focus on items relevant to litigation and legal discovery. Include the source URL for each item."
            ),
            "output_schema": {
                "properties": {
                    "adverse_items": {
                        "type": "string",
                        "description": (
                            "JSON array of adverse news items relevant to legal discovery and litigation risk. "
                            "Include: lawsuits, regulatory actions, government investigations, fines or penalties, "
                            "consent decrees, fraud allegations, data breaches, whistleblower complaints, "
                            "environmental violations, executive misconduct, labor disputes, sanctions, "
                            "bankruptcy filings, class actions, and significant legal controversies. "
                            "Each item should be a JSON object with keys: "
                            "headline (string, concise factual title), "
                            "summary (string, 2-3 sentences explaining what happened, parties involved, and outcome or current status), "
                            "urls (array of strings, direct URLs to primary source articles). "
                            "Return '[]' if no material adverse news found."
                        ),
                    },
                },
                "required": ["adverse_items"],
            },
        },
        "products_services": {
            "query": (
                f"As of {today}, describe the business operations of {company_name}{loc} relevant to litigation discovery. "
                f"Include: main product lines and services offered, business practices and operational methods, "
                f"supply chain and distribution, target market segments, geographic markets served, "
                f"regulatory oversight applicable to their operations, "
                f"and any operations that have been subject to legal scrutiny or regulatory action."
            ),
            "output_schema": {
                "properties": {
                    "products": {"type": "string", "description": "Main products and product lines with descriptions"},
                    "services": {"type": "string", "description": "Services offered with descriptions"},
                    "market_segments": {"type": "string", "description": "Target market segments and customer types"},
                    "geographic_reach": {"type": "string", "description": "Geographic markets and regions served"},
                    "competitive_positioning": {"type": "string", "description": "Market position, competitors, competitive advantages"},
                    "summary": {"type": "string", "description": "Brief overview of the entity's business operations relevant to legal discovery"},
                },
                "required": ["products", "summary"],
            },
        },
        "litigation_history": {
            "query": (
                f"As of {today}, research the comprehensive litigation history of {company_name}{loc}. "
                f"Include: civil lawsuits filed by and against the entity, criminal proceedings, "
                f"arbitration and mediation matters, class action lawsuits and mass torts, "
                f"settlements and consent decrees with dollar amounts where available, "
                f"injunctions and court orders, regulatory enforcement actions, "
                f"and notable legal disputes from the past 10 years."
            ),
            "output_schema": {
                "properties": {
                    "litigation_cases": {"type": "string", "description": "Major civil and criminal cases filed by and against the entity, with case details and outcomes"},
                    "settlements": {"type": "string", "description": "Known settlements, judgments, and consent decrees with amounts where available"},
                    "regulatory_actions": {"type": "string", "description": "Regulatory enforcement actions, fines, penalties, and government orders"},
                    "court_filings": {"type": "string", "description": "Notable court filings, injunctions, restraining orders, and judicial opinions"},
                    "summary": {"type": "string", "description": "Summary of litigation history and legal track record"},
                },
                "required": ["summary"],
            },
        },
        "legal_precedent": {
            "query": (
                f"As of {today}, research relevant case law, legal precedents, and landmark rulings "
                f"that pertain to {company_name}{loc} or their industry and legal disputes. "
                f"Include: key judicial opinions and rulings in cases involving the entity, "
                f"precedent-setting decisions that affect their business or industry, "
                f"appellate court decisions and circuit splits relevant to their litigation, "
                f"Supreme Court rulings that impact their legal exposure, "
                f"regulatory interpretations and administrative law decisions, "
                f"and notable legal theories or doctrines applied in cases against similar entities. "
                f"Provide case citations (case name, court, year) where available."
            ),
            "output_schema": {
                "properties": {
                    "key_rulings": {"type": "string", "description": "Key judicial opinions and rulings directly involving the entity, with case citations (case name, court, year)"},
                    "industry_precedent": {"type": "string", "description": "Precedent-setting decisions affecting the entity's industry, with case citations"},
                    "appellate_decisions": {"type": "string", "description": "Relevant appellate court decisions, circuit splits, and Supreme Court rulings with citations"},
                    "regulatory_decisions": {"type": "string", "description": "Administrative law decisions, regulatory interpretations, and agency rulings relevant to the entity"},
                    "legal_theories": {"type": "string", "description": "Notable legal theories, doctrines, or causes of action commonly applied in cases involving this entity or industry"},
                    "summary": {"type": "string", "description": "Executive summary of the legal precedent landscape and its implications for litigation in 3-4 sentences"},
                },
                "required": ["summary"],
            },
        },
    }


def get_linkedin_task(
    company_name: str,
    leader_names: list[str],
    location: Optional[str] = None,
) -> Dict[str, Any]:
    """
    Build a LinkedIn profile lookup task using the exact leader names
    already discovered by the company_info task.
    """
    loc = _location_clause(location)
    names_list = ", ".join(leader_names)

    return {
        "query": (
            f"Find the LinkedIn profile URLs for these specific executives at {company_name}{loc}: {names_list}. "
            f"For each person, find their actual LinkedIn profile page URL (linkedin.com/in/...). "
            f"Only include verified LinkedIn URLs that you find through search."
        ),
        "output_schema": {
            "properties": {
                "linkedin_profiles": {
                    "type": "string",
                    "description": (
                        "JSON object mapping each senior executive's full name to their LinkedIn profile URL. "
                        f"The executives to search for are: {names_list}. "
                        "Example: {\"Michael Rousseau\": \"https://www.linkedin.com/in/michael-rousseau-abc123\", "
                        "\"John DiBert\": \"https://www.linkedin.com/in/john-dibert-xyz789\"}. "
                        "Only include URLs you actually found. Omit anyone whose profile was not found."
                    ),
                },
            },
            "required": ["linkedin_profiles"],
        },
    }
