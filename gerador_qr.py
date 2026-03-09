import qrcode
import pandas as pd
import os

# 1. Carrega os dados garantindo que o RA seja tratado como texto
df = pd.read_csv("alunos.csv", dtype={'RA': str})

# Cria uma pasta para não bagunçar seu diretório atual
os.makedirs("qrcodes_gerados", exist_ok=True)

print("Iniciando geração de QR Codes...")

for row in df.itertuples():
    # Acessa as colunas pelo nome e remove espaços extras
    ra = str(row.RA).strip()
    nome = str(row.Nome).strip()
    
    # Conteúdo do QR Code (Exatamente o que o seu scanner vai ler)
    conteudo = f"{ra}|{nome}"
    
    print(f"Gerando: {ra} - {nome}")
    
    # Gera o QR Code
    img = qrcode.make(conteudo)
    
    # Salva usando apenas o RA no nome do arquivo (evita erros de caracteres)
    img.save(f"qrcodes_gerados/{ra}.png")

print("\nConcluído! Verifique a pasta 'qrcodes_gerados'.")