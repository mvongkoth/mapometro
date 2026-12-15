-- Activer PostGIS
CREATE EXTENSION IF NOT EXISTS postgis;

-- Créer une table points avec un champ géométrie
CREATE TABLE points (
    id SERIAL PRIMARY KEY,
    name TEXT,
    geom geometry(Point, 4326)
);

-- Insérer des données exemples
INSERT INTO points (name, geom) VALUES
('Paris', ST_SetSRID(ST_MakePoint(2.3522, 48.8566), 4326)),
('Lyon', ST_SetSRID(ST_MakePoint(4.8357, 45.7640), 4326)),
('Marseille', ST_SetSRID(ST_MakePoint(5.3698, 43.2965), 4326));


-- CREATE TABLE public.ligne_metro
-- (
--     ogc_fid integer,
--     wkb_geometry geometry,
--     osm_id numeric,
--     route character varying,
--     type character varying,
--     name character varying,
--     short_name character varying,
--     ref character varying,
--     ref_fr_rat character varying,
--     operator character varying,
--     network character varying,
--     "to" character varying,
--     "from" character varying,
--     descriptio character varying,
--     opening_hours character varying,
--     wheelchair character varying,
--     colour character varying,
--     by_night character varying,
--     public_tra character varying,
--     wikidata character varying,
--     wikipedia character varying,
--     twitter character varying,
--     source character varying,
--     note character varying,
--     osm_version character varying,
--     osm_timestamp character varying
-- );



-- COPY ligne_de_metro (
--     FID,
--     osm_id,
--     route,
--     type,
--     name,
--     short_name,
--     ref,
--     ref-FR-RATP,
--     operator,
--     network,
--     to,
--     from,
--     description,
--     opening_hours,
--     wheelchair,
--     colour,
--     by_night,
--     public_transport-version,
--     wikidata,
--     wikipedia,
--     twitter,
--     source,
--     note,
--     osm_version,
--     osm_timestamp,
--     the_geom
-- ) 
-- FROM 'C:\Users\User\Desktop\Mapometro\data\subway_routes_line.csv'
-- WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');


-- ALTER TABLE IF EXISTS public.ligne_metro
--     OWNER to postgres;