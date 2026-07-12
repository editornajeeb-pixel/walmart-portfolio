from reportlab.lib.pagesizes import LETTER
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, ListFlowable, ListItem
from reportlab.lib import colors

OUT = "/home/claude/portfolio/public/resume/Syed-Najeeb-Ahmed-Resume.pdf"

styles = getSampleStyleSheet()
navy = colors.HexColor("#041E42")
gray = colors.HexColor("#5B6472")

name_style = ParagraphStyle("Name", parent=styles["Title"], fontName="Helvetica-Bold",
                             fontSize=20, textColor=navy, spaceAfter=2, alignment=TA_LEFT)
contact_style = ParagraphStyle("Contact", parent=styles["Normal"], fontSize=9.5,
                                 textColor=gray, spaceAfter=10)
h2 = ParagraphStyle("H2", parent=styles["Heading2"], fontName="Helvetica-Bold", fontSize=11.5,
                     textColor=navy, spaceBefore=12, spaceAfter=4, borderPadding=0)
role_title = ParagraphStyle("RoleTitle", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=10.5, spaceAfter=0)
role_meta = ParagraphStyle("RoleMeta", parent=styles["Normal"], fontSize=9.5, textColor=gray, spaceAfter=3)
body = ParagraphStyle("Body", parent=styles["Normal"], fontSize=9.7, leading=13.5, spaceAfter=6)
bullet = ParagraphStyle("Bullet", parent=styles["Normal"], fontSize=9.5, leading=13, spaceAfter=1)

doc = SimpleDocTemplate(OUT, pagesize=LETTER,
                         leftMargin=0.7*inch, rightMargin=0.7*inch,
                         topMargin=0.6*inch, bottomMargin=0.6*inch,
                         title="Syed Najeeb Ahmed - Resume")

story = []
story.append(Paragraph("Syed Najeeb Ahmed", name_style))
story.append(Paragraph("+91 9542111152 &nbsp;|&nbsp; syednjb26@gmail.com &nbsp;|&nbsp; Hyderabad, India", contact_style))

def section(title):
    story.append(Paragraph(title.upper(), h2))
    story.append(Spacer(1, 0.02*inch))

def bullets(items):
    story.append(ListFlowable(
        [ListItem(Paragraph(i, bullet), leftIndent=8, bulletFontSize=6) for i in items],
        bulletType="bullet", start="•", leftIndent=14, spaceBefore=0, spaceAfter=6,
    ))

section("Summary")
story.append(Paragraph(
    "Progressed through multiple leadership roles by consistently delivering measurable business "
    "outcomes, coaching high-performing teams, and improving operational efficiency. Experienced in "
    "leading teams of up to 25 associates, driving KPI improvements through data-driven coaching, "
    "stakeholder communication, and continuous process optimization. Strong background in customer "
    "experience, escalation management, technical troubleshooting, workforce coaching, operational "
    "reporting, CRM migrations, and cross-functional collaboration. Passionate about leveraging "
    "Artificial Intelligence responsibly to improve operational workflows, enhance productivity, "
    "simplify knowledge management, automate repetitive tasks, and support better decision-making "
    "while maintaining customer privacy and organizational security standards.", body))

section("Experience")

roles = [
    ("Customer Sales & Solutions Specialist", "Best Buy (via 24/7.ai)", "May 2025 – June 2026", [
        "Assisted customers with a wide range of consumer electronics and home products.",
        "Converted product availability inquiries into consultative sales opportunities.",
        "Recommended suitable products based on customer needs.",
        "Delivered exceptional customer experiences through empathy and consultative communication.",
        "Balanced sales objectives with customer satisfaction; maintained strong performance across sales and operational metrics.",
    ]),
    ("Career Break — Bereavement Leave", "", "2024 – 2025", [
        "Planned bereavement leave following the loss of an immediate family member.",
        "Focused on personal recovery and expanding knowledge in AI tools, workflow automation, and digital productivity.",
        "Returned to the workforce with renewed focus and broader technical capabilities.",
    ]),
    ("Launchpad Team Manager (Interim)", "Amazon · Team Size: 15–25 Associates", "2023 – 2024", [
        "Led daily operations for customer support teams; segregated team members by performance metrics.",
        "Conducted regular coaching sessions; led daily huddles and performance discussions.",
        "Reviewed operational metrics using Tableau; extracted and cleaned data via Microsoft SharePoint.",
        "Communicated business insights through Power BI dashboards; presented daily, weekly, and monthly operational reviews.",
        "Assisted with enterprise CRM migration, supporting adoption, coaching, and optimization of the new platform.",
    ]),
    ("Subject Matter Expert (SME)", "Amazon", "2022 (Approx. 6 Months)", [
        "Supported newly hired associates during onboarding and live customer interactions.",
        "Clarified process updates and troubleshooting methods; shared daily updates with Team Managers.",
        "Served as a bridge between frontline associates and leadership.",
    ]),
    ("Advanced Technician (L3)", "Amazon", "Late 2020 – 2022", [
        "Supported advanced Amazon products including Astro, Thermostats, and other premium smart devices.",
        "Acted as an escalation point for challenging customer cases and managerial escalation calls.",
        "Guided associates through difficult troubleshooting scenarios.",
    ]),
    ("Technical Support Associate", "Amazon", "September 2019 – Late 2020", [
        "Delivered technical support through phone, chat, and other channels for Alexa, Fire TV, Fire Tablet, Kindle, Echo devices.",
        "Diagnosed software, hardware, connectivity, and account-related issues.",
        "Maintained high customer satisfaction while adhering to quality and operational metrics.",
    ]),
    ("Assistant Architect", "Golden Gate Engineering Consultants, UAE", "2016 – 2018", [
        "Assisted architects in preparing engineering drawings within established SOPs and quality standards.",
        "Coordinated with multicultural teams and clients; developed strong cross-cultural communication skills.",
    ]),
]

for title, org, dates, items in roles:
    line = f"{title}" + (f" — {org}" if org else "")
    story.append(Paragraph(line, role_title))
    story.append(Paragraph(dates, role_meta))
    bullets(items)

section("Key Projects & Business Impact")
bullets([
    "<b>Customer Experience Recovery Pilot</b> — Contacted dissatisfied device customers, diagnosed root causes, and restored confidence. Improved customer ratings by approximately 35–40%.",
    "<b>Repeat Contact Reduction</b> — Analyzed interaction trends and coached associates on recurring issues. Reduced repeat contact rate at the Hyderabad site by approximately 15%.",
    "<b>Average Handle Time Improvement</b> — Delivered focused coaching on troubleshooting and call flow. Reduced Average Handle Time by 2–3 minutes per coached associate while maintaining quality.",
    "<b>Enterprise CRM Migration</b> — Learned new workflows, coached team members, and supported adoption across the team.",
    "<b>Site Improvement Projects</b> — Participated in operational improvement initiatives benefiting the Hyderabad site.",
])

section("Technical & Professional Skills")
story.append(Paragraph(
    "Team Management, Performance Coaching, Stakeholder Management, Operational Excellence, "
    "Continuous Improvement, Process Optimization, Employee Engagement, Customer Experience Management, "
    "Escalation Management, Workforce Planning, Root Cause Analysis, Decision Making, KPI Monitoring, "
    "Performance Reporting, Dashboard Interpretation, Business Reviews, Trend Analysis, Operational Reporting, "
    "Data Cleaning, Data Interpretation, Technical Support, Sales Consultation, Customer Retention, "
    "De-escalation, Quality Improvement, Contact Resolution, Omnichannel Support, AI-assisted Workflow "
    "Optimization, Prompt Engineering, Knowledge Management, Documentation Automation, Meeting Summaries, "
    "Training Content Creation, Presentation Assistance, Operational Process Automation (non-sensitive use cases), "
    "Microsoft Excel, Microsoft PowerPoint, Microsoft SharePoint, Tableau, Power BI, CSC, AC3, "
    "Enterprise CRM Systems, Adobe Photoshop, Canva.", body))

section("Leadership Exposure")
bullets([
    "<b>Concession Abuse Prevention Team</b> (Approx. 6 Months) — Performance monitoring, deep-dive investigations, coaching using operational insights, trend identification, root cause analysis, business reporting, performance improvement planning.",
    "<b>Technical Support Operations Team</b> (Approx. 6 Months) — Daily operational management, performance coaching, escalation handling, employee engagement, customer satisfaction improvement, stakeholder communication, team performance reviews.",
])

section("Education")
story.append(Paragraph("Diploma in Civil Engineering — Karnataka Board of Technical Education, Graduated 2013", body))
story.append(Paragraph("Secondary School — Royal Oxford School, Chittapur, Karnataka, Completed 2009", body))

section("Additional Learning")
story.append(Paragraph("AutoCAD, Autodesk 3ds Max, AI Prompt Engineering, Modern AI Productivity Tools, Workflow Automation Concepts", body))

section("Professional Strengths")
story.append(Paragraph(
    "Operations Leadership, Coaching & Mentoring, Business Communication, Customer Experience, "
    "Escalation Management, Data Interpretation, Process Improvement, Team Development, Operational "
    "Reporting, Cross-functional Collaboration, Analytical Thinking, Continuous Learning, Adaptability, "
    "AI-driven Productivity.", body))

doc.build(story)
print("Resume written to", OUT)
