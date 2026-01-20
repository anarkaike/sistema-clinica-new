🚀 ARQUITETURA ENXUTA: CONTROLLERS MAGROS, SERVICES FORTES

Por que alguns sistemas escalam com elegância enquanto outros viram pesadelos de manutenção?

A resposta está na **separação clara de responsabilidades**.

O DILEMA QUE TODO TIME ENFRENTA 😫

Você abre um Controller e encontra 300 linhas de código. Validações, regras de negócio, queries, envio de emails... tudo misturado. O resultado?
❌ Impossível reutilizar em API
❌ Testes unitários complexos
❌ Onboarding lento para novos devs

A ESTRATÉGIA QUE MUDA O JOGO 💡

A recomendação é cristalina: **Controllers orquestram, Services concentram, Models enriquecem.**

1️⃣ CONTROLLERS: OS MAESTROS MINIMALISTAS
Um Controller deve apenas receber a requisição, delegar e retornar a resposta.
👉 [VER IMAGEM 1: Exemplo de Controller Limpo]

2️⃣ SERVICES: ONDE A MÁGICA ACONTECE
Aqui vivem as regras de negócio, transações de banco (DB::transaction) e integrações.
👉 [VER IMAGEM 2: Exemplo de Service Robusto]

3️⃣ MODELS: RICOS EM RELAÇÕES
Models conhecem seus relacionamentos e escopos, mas deixam a lógica complexa para os Services.
👉 [VER IMAGEM 3: Exemplo de Model Inteligente]

🚀 NÍVEL EXPERT: LARAVEL ORION

Quer levar isso ao extremo? O **Laravel Orion** elimina quase todo o boilerplate.
Seu Controller define apenas Model, Request e Policy. O resto (CRUD, paginação, filtros, busca) vem pronto!
👉 [VER IMAGEM 4: Exemplo com Laravel Orion]

O IMPACTO REAL 📈

Quando essa arquitetura é aplicada:
✅ Velocidade de entrega aumenta
✅ Qualidade de código melhora
✅ Time cresce sem caos

A arquitetura não é sobre seguir dogmas. É sobre **criar sistemas que sobrevivem ao crescimento**.

👇 E você, como organiza suas camadas? Já enfrentou o dilema do "Controller Deus"?

#laravel #php #arquitetura #backend #cleanarchitecture #softwareengineering #servicelayer #codequality

---

📸 IMAGENS DOS TRECHOS DE CÓDIGOS

IMAGEM 1 (Controller):
Exemplo de método `store` simples:
```php
public function store(CreateRequest $request) {
    $data = $this->service->create($request->validated());
    return new Resource($data);
}
```

---

IMAGEM 2 (Service):
Exemplo de uso de `DB::transaction` encapsulando a lógica:
```php
public function create(array $data) {
    return DB::transaction(function() use ($data) {
        $this->validate($data);
        $item = $this->repo->create($data);
        event(new Created($item));
        return $item;
    });
}
```

---

IMAGEM 3 (Model):
Exemplo de relacionamentos e Scopes (`scopeUpcoming`).
```php
class Appointment extends Model
{
    public function patient(): BelongsTo
    {
        return $this->belongsTo(Patient::class);
    }
    
    public function scopeUpcoming($query)
    {
        return $query->where('scheduled_at', '>', now());
    }
}
```

---

IMAGEM 4 (Orion):
Exemplo de classe estendendo `OrionController` com apenas 3 propriedades definidas.
```php
class AppointmentController extends OrionController
{
    protected $model = Appointment::class;
    protected $request = CreateAppointmentRequest::class;
    protected $policy = AppointmentPolicy::class;
}
```

---

IMAGEM 5 (Capa):
Ilustração minimalista de blocos organizados (Prompt: Nano Banana).
