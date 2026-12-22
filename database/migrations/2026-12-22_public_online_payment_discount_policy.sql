-- REV-01D: public policy snapshot aligned with current booking workflows.
-- Do not overwrite historic *_special keys or reservation amounts.
INSERT INTO resort_settings (setting_key,setting_value) VALUES
 ('public_entrance_discount_pct',20),
 ('public_online_full_payment_pct',100),
 ('public_online_id_discount_allowed',1)
ON DUPLICATE KEY UPDATE setting_key=resort_settings.setting_key;
