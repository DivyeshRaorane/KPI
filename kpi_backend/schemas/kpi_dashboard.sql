CREATE TABLE kpi_dashboard (
    id SERIAL PRIMARY KEY,
    dept TEXT,
    kpi TEXT,
    unit TEXT,
    target NUMERIC(5,2),
    jan NUMERIC(5,2),
    feb NUMERIC(5,2),
    mar NUMERIC(5,2),
    ytd_avg NUMERIC(5,2),
    percent_vs_target NUMERIC(5,2),
    status TEXT
);