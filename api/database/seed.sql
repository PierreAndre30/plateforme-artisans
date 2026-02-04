USE plateforme_artisans;

INSERT INTO artisan
(nom, specialite, ville, categorie, note, email, site_web, top)
VALUES
('Boucherie Dumont', 'Boucher', 'Lyon', 'Alimentation', 9, 'boucherie.dumond@gmail.com', NULL, false),
('Au pain chaud', 'Boulanger', 'Montélimar', 'Alimentation', 5.3, 'aupainchaud@hotmail.com', NULL, true),
('Chocolaterie Labbé', 'Chocolatier', 'Lyon', 'Alimentation', 2.3, 'chocolaterie-labbe@gmail.com', 'https://chocolaterie-labbe.fr', true),
('Traiteur Truchon', 'Traiteur', 'Lyon', 'Alimentation', 6.7, 'contact@truchon-traiteur.fr', 'https://truchon-traiteur.fr', false),

('Orville Salmons', 'Chauffagiste', 'Evian', 'Bâtiment', 5, 'o-salmons@live.com', NULL, true),
('Mont Blanc Electricité', 'Electricien', 'Chamonix', 'Bâtiment', 9, 'contact@mont-blanc-electricite.com', 'https://mont-blanc-electricite.com', false),
('Boutot & fils', 'Menuisier', 'Bourg-en-Bresse', 'Bâtiment', 3.8, 'boutot-menuiserie@gmail.com', 'https://boutot-menuiserie.com', false),
('Vallis Bellemare', 'Plombier', 'Vienne', 'Bâtiment', 4, 'v.bellemare@gmail.com', 'https://plomberie-bellemare.com', false);
