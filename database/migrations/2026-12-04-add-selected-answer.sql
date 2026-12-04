-- CyberSpace: add the selected answer to each survey vote.
-- Run once against the existing cyberchat database. Existing rows remain intact and get NULL.
USE cyberchat;
ALTER TABLE survey_votes
  ADD COLUMN selectedAnswer TINYINT UNSIGNED NULL DEFAULT NULL
  AFTER username;
