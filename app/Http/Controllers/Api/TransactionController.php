<?php

namespace App\Http\Controllers\Api;

use App\Application\Finance\Commands\CapturePaymentCommand;
use App\Application\Finance\Handlers\CapturePaymentHandler;
use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\SyncTransactionsRequest;
use App\Http\Requests\TransactionRequest;
use App\Http\Resources\TransactionResource;
use App\Models\Transaction;
use App\Repositories\Contracts\TransactionRepositoryInterface;
use Illuminate\Support\Carbon;
use Illuminate\Http\JsonResponse;
use Orion\Http\Requests\Request;

class TransactionController extends ResourceController
{
    use SyncableController;

    public function __construct(
        protected TransactionRepositoryInterface $repository,
        protected CapturePaymentHandler $capturePaymentHandler
    ) {
        parent::__construct();
        $this->authorizeResource(Transaction::class, 'transaction');
    }

    protected $model = Transaction::class;

    protected $request = TransactionRequest::class;

    protected $resource = TransactionResource::class;

    protected $collection = TransactionResource::class;

    public function resourceCollectionClass()
    {
        return TransactionResource::class;
    }

    public function searchableBy(): array
    {
        return ['payment_method'];
    }

    public function filterableBy(): array
    {
        return ['transaction_id', 'business_id', 'business_unit_id', 'sale_id', 'status_lookup_id', 'created_at', 'updated_at'];
    }

    public function includes(): array
    {
        return ['status', 'sale', 'business', 'businessUnit'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function index(Request $request)
    {
        if ($request->has('search')) {
            $request->merge(['q' => $request->input('search')]);
        }

        $query = $this->buildFetchQuery($request, []);

        if ($request->has('q')) {
            $q = $request->input('q');
            $query->where('payment_method', 'like', '%'.$q.'%');
        }

        $query->orderBy('created_at', 'desc');

        $paginated = $query->paginate($request->input('per_page', 15));

        return TransactionResource::collection($paginated);
    }

    public function store(Request $request): JsonResponse
    {
        $payload = $request->validated();
        $command = CapturePaymentCommand::fromArray($payload);
        $transactionId = $this->capturePaymentHandler->handle($command);

        $transaction = Transaction::with('sale')->findOrFail($transactionId);

        return TransactionResource::make($transaction)
            ->response()
            ->setStatusCode(201);
    }

    public function sync(SyncTransactionsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(Transaction::class, $businessId, $since, $excludeIds, ['transactions.transaction_id as id', 'transactions.deleted_at'], TransactionResource::class);
    }
}

