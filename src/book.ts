// biome-ignore lint: AssemblyScript not support import type
import { BookMinted as BookMintedEvent } from "../generated/Book/Book";
import { Book } from "../generated/schema";

export function handleBookMinted(event: BookMintedEvent): void {
	const entity = new Book(event.params.bookId.toString());

	entity.bookId = event.params.bookId;
	entity.owner = event.params.to;
	entity.bookURI = event.params.bookURI;

	entity.blockNumber = event.block.number;
	entity.blockTimestamp = event.block.timestamp;
	entity.transactionHash = event.transaction.hash;

	entity.save();
}
