CREATE TABLE IF NOT EXISTS public.addresses
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL,
    street character varying(255) COLLATE pg_catalog."default" NOT NULL,
    number character varying(20) COLLATE pg_catalog."default" NOT NULL,
    complement character varying(255) COLLATE pg_catalog."default",
    neighborhood character varying(255) COLLATE pg_catalog."default" NOT NULL,
    city character varying(255) COLLATE pg_catalog."default" NOT NULL,
    state character varying(100) COLLATE pg_catalog."default" NOT NULL,
    zip_code character varying(20) COLLATE pg_catalog."default" NOT NULL,
    country character varying(10) COLLATE pg_catalog."default" NOT NULL DEFAULT 'BR',
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    CONSTRAINT addresses_pkey PRIMARY KEY (id),
    CONSTRAINT addresses_user_id_fkey FOREIGN KEY (user_id)
        REFERENCES public.users (id) ON DELETE CASCADE
)

TABLESPACE pg_default;

ALTER TABLE public.addresses
    OWNER to postgres;
