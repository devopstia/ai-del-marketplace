# Training domain for the website-development lessons (owner 2026-11-28: "use devopseasylearningacademy.com").
# The parent zone also holds records for other systems (apex and www), so lessons never touch it: they get their own
# delegated zone, labs.devopseasylearningacademy.com, and create/delete records only there (docs/TRAINING_DOMAIN.md).
# The parent zone itself is NOT managed here; only one NS record is added to it.

data "aws_route53_zone" "academy" {
  name         = "devopseasylearningacademy.com."
  private_zone = false
}

resource "aws_route53_zone" "labs" {
  name          = "labs.devopseasylearningacademy.com"
  comment       = "DEL training labs (website lessons). Records here are created and destroyed by the lessons."
  force_destroy = false
  tags          = { Purpose = "training-labs" }
}

resource "aws_route53_record" "labs_delegation" {
  zone_id = data.aws_route53_zone.academy.zone_id
  name    = "labs.devopseasylearningacademy.com"
  type    = "NS"
  ttl     = 300
  records = aws_route53_zone.labs.name_servers
}

output "labs_zone_id" { value = aws_route53_zone.labs.zone_id }
output "labs_zone_name_servers" { value = aws_route53_zone.labs.name_servers }
